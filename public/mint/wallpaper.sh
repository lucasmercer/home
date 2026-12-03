#!/bin/bash
# ============================================================================
# Instalador Global de Wallpaper para Linux Mint (Cinnamon / MATE / XFCE)
# Executar com: sudo bash wallpaper.sh
# ============================================================================

set -euo pipefail

if [ "$EUID" -ne 0 ]; then
    echo "❌ Execute como administrador: sudo bash wallpaper.sh"
    exit 1
fi

SCRIPT_CHECK="/usr/local/bin/lucas-wallpaper-check.sh"
AUTOSTART_SCRIPT="/usr/local/bin/lucas-wallpaper-apply-user.sh"
AUTOSTART_DESKTOP="/etc/xdg/autostart/lucas-wallpaper-apply.desktop"
SERVICE_FILE="/etc/systemd/system/lucas-wallpaper.service"
TIMER_FILE="/etc/systemd/system/lucas-wallpaper.timer"

BASE_DIR="/var/local/lucas-wallpaper"
LOG="/var/log/lucas-wallpaper.log"

mkdir -p "$BASE_DIR"
touch "$LOG"
[ -f "$BASE_DIR/version.txt" ] || echo "0" > "$BASE_DIR/version.txt"

# 1. Script que força o recarregamento do wallpaper na sessão gráfica do usuário
cat > "$AUTOSTART_SCRIPT" << 'EOF'
#!/bin/bash
IMG_FILE="/usr/share/backgrounds/linuxmint/default_background.jpg"
[ -f "$IMG_FILE" ] || exit 0

URI="file://$IMG_FILE"

# Cinnamon (limpa e reaplica para furar o cache de memória)
if command -v gsettings >/dev/null 2>&1; then
    if gsettings list-schemas 2>/dev/null | grep -q "^org\.cinnamon\.desktop\.background$"; then
        gsettings set org.cinnamon.desktop.background picture-uri ''
        gsettings set org.cinnamon.desktop.background picture-uri "$URI"
        gsettings set org.cinnamon.desktop.background picture-options 'zoom'
    fi
    # MATE
    if gsettings list-schemas 2>/dev/null | grep -q "^org\.mate\.background$"; then
        gsettings set org.mate.background picture-filename ''
        gsettings set org.mate.background picture-filename "$IMG_FILE"
        gsettings set org.mate.background picture-options 'zoom'
    fi
fi

# XFCE
if command -v xfconf-query >/dev/null 2>&1; then
    for prop in $(xfconf-query -c xfce4-desktop -l 2>/dev/null | grep -E "last-image$|image-path$"); do
        xfconf-query -c xfce4-desktop -p "$prop" -s "$IMG_FILE" 2>/dev/null || true
    done
fi
EOF
chmod 755 "$AUTOSTART_SCRIPT"

# Garante aplicação no login para qualquer usuário
cat > "$AUTOSTART_DESKTOP" << 'EOF'
[Desktop Entry]
Type=Application
Name=Aplicar Wallpaper Corporativo
Exec=/usr/local/bin/lucas-wallpaper-apply-user.sh
Hidden=false
NoDisplay=true
X-GNOME-Autostart-enabled=true
EOF

# 2. Script principal executado como root pelo systemd
cat > "$SCRIPT_CHECK" << 'EOF'
#!/bin/bash
set -euo pipefail

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"

URL_VERSION="https://www.lucasleniar.com.br/mint/version.txt"
URL_IMAGEM="https://www.lucasleniar.com.br/mint/wallpaper.jpg"

BASE_DIR="/var/local/lucas-wallpaper"
VER_LOCAL="$BASE_DIR/version.txt"
IMG_DESTINO="/usr/share/backgrounds/linuxmint/default_background.jpg"
LOG="/var/log/lucas-wallpaper.log"

log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" >> "$LOG"
}

if [ "$EUID" -ne 0 ]; then
    echo "Este script deve ser executado como root (sudo)." >&2
    exit 1
fi

mkdir -p "$BASE_DIR" "$(dirname "$IMG_DESTINO")"
[ -f "$VER_LOCAL" ] || echo "0" > "$VER_LOCAL"

TMP_VER=$(mktemp)
TMP_IMG=$(mktemp)
trap 'rm -f "$TMP_VER" "$TMP_IMG"' EXIT

if command -v curl >/dev/null 2>&1; then
    curl -fsSL --connect-timeout 15 --max-time 30 "$URL_VERSION" -o "$TMP_VER" || { log "Erro ao baixar version.txt"; exit 0; }
else
    wget -q --timeout=15 --tries=2 -O "$TMP_VER" "$URL_VERSION" || { log "Erro ao baixar version.txt"; exit 0; }
fi

VER_REMOTA=$(tr -d -c '0-9' < "$TMP_VER")
VER_ATUAL=$(tr -d -c '0-9' < "$VER_LOCAL")

if [[ ! "$VER_REMOTA" =~ ^[0-9]{8}$ ]]; then
    log "Formato inválido em version.txt: '$VER_REMOTA' (esperado AAAAMMDD)"
    exit 0
fi

[ -z "$VER_ATUAL" ] && VER_ATUAL=0

if [ "$VER_REMOTA" -gt "$VER_ATUAL" ]; then
    log "Nova versão detectada: $VER_REMOTA (atual: $VER_ATUAL). Baixando imagem..."

    if command -v curl >/dev/null 2>&1; then
        curl -fsSL --connect-timeout 15 --max-time 60 "$URL_IMAGEM" -o "$TMP_IMG" || { log "Erro ao baixar imagem"; exit 1; }
    else
        wget -q --timeout=15 --tries=2 -O "$TMP_IMG" "$URL_IMAGEM" || { log "Erro ao baixar imagem"; exit 1; }
    fi

    if [ ! -s "$TMP_IMG" ]; then
        log "Erro: imagem baixada está vazia."
        exit 1
    fi

    # Remove arquivo/link anterior e instala a nova imagem padrão
    rm -f "$IMG_DESTINO"
    install -m 644 "$TMP_IMG" "$IMG_DESTINO"

    # Aplica imediatamente para todos os usuários gráficos logados (inclui guest-*)
    for uid_dir in /run/user/*; do
        [ -d "$uid_dir" ] || continue
        USER_UID=$(basename "$uid_dir")
        [[ "$USER_UID" =~ ^[0-9]+$ ]] || continue
        [ "$USER_UID" -eq 0 ] && continue

        USERNAME=$(id -nu "$USER_UID" 2>/dev/null || true)
        [ -n "$USERNAME" ] || continue
        [[ "$USERNAME" =~ ^(lightdm|gdm|sddm)$ ]] && continue

        USER_HOME=$(getent passwd "$USERNAME" | cut -d: -f6)

        if [ -S "$uid_dir/bus" ]; then
            if runuser -u "$USERNAME" -- env \
                HOME="$USER_HOME" \
                XDG_RUNTIME_DIR="$uid_dir" \
                DBUS_SESSION_BUS_ADDRESS="unix:path=$uid_dir/bus" \
                DISPLAY=":0" \
                /usr/local/bin/lucas-wallpaper-apply-user.sh >> "$LOG" 2>&1; then
                log "Wallpaper aplicado para o usuário: $USERNAME (UID $USER_UID)"
            else
                log "Falha ao aplicar wallpaper para o usuário: $USERNAME (UID $USER_UID)"
            fi
        fi
    done

    echo "$VER_REMOTA" > "$VER_LOCAL"
    log "Wallpaper atualizado com sucesso para a versão $VER_REMOTA."
else
    log "Sem alterações (versão atual: $VER_ATUAL)."
fi
EOF
chmod 755 "$SCRIPT_CHECK"

# 3. Systemd Service e Timer (a cada 4 horas)
cat > "$SERVICE_FILE" << 'EOF'
[Unit]
Description=Lucas Wallpaper - Verificação e Atualização
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/local/bin/lucas-wallpaper-check.sh
User=root
EOF

cat > "$TIMER_FILE" << 'EOF'
[Unit]
Description=Timer de verificação do wallpaper (a cada 4 horas)

[Timer]
OnBootSec=2min
OnUnitActiveSec=4h
Persistent=true

[Install]
WantedBy=timers.target
EOF

systemctl daemon-reload
systemctl enable --now lucas-wallpaper.timer

echo "▶ Executando primeira verificação agora..."
"$SCRIPT_CHECK"

echo "======================================================="
echo "✅ INSTALAÇÃO DO WALLPAPER CONCLUÍDA"
echo "⏱️  Verificação automática: 2min após boot e a cada 4h"
echo "📝 Log: $LOG"
echo "======================================================="
