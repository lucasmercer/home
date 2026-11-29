#!/bin/bash
# ============================================================================
# Instalador de Atualização Remota Controlada por Data - Linux Mint
# Executar com: sudo bash update.sh
# ============================================================================

set -euo pipefail

if [ "$EUID" -ne 0 ]; then
    echo "❌ Execute como administrador: sudo bash update.sh"
    exit 1
fi

SCRIPT_PATH="/usr/local/bin/auto-update-mint.sh"
SERVICE_FILE="/etc/systemd/system/auto-update-mint.service"
TIMER_FILE="/etc/systemd/system/auto-update-mint.timer"
BASE_DIR="/var/local/lucas-update"
LOG="/var/log/auto-update-mint.log"

mkdir -p "$BASE_DIR"
touch "$LOG"
[ -f "$BASE_DIR/version.txt" ] || echo "0" > "$BASE_DIR/version.txt"

cat > "$SCRIPT_PATH" << 'EOF'
#!/bin/bash
set -euo pipefail

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
export DEBIAN_FRONTEND=noninteractive

REMOTE_URL="https://www.lucasleniar.com.br/mint/apt-version.txt"
LOCAL_FILE="/var/local/lucas-update/version.txt"
LOG="/var/log/auto-update-mint.log"

log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" >> "$LOG"
}

if [ "$EUID" -ne 0 ]; then
    echo "Este script deve ser executado como root (sudo)." >&2
    exit 1
fi

mkdir -p "$(dirname "$LOCAL_FILE")"
[ -f "$LOCAL_FILE" ] || echo "0" > "$LOCAL_FILE"

TMP_VER=$(mktemp)
trap 'rm -f "$TMP_VER"' EXIT

if command -v curl >/dev/null 2>&1; then
    curl -fsSL --connect-timeout 15 --max-time 30 "$REMOTE_URL" -o "$TMP_VER" || { log "Erro ao baixar apt-version.txt"; exit 0; }
else
    wget -q --timeout=15 --tries=2 -O "$TMP_VER" "$REMOTE_URL" || { log "Erro ao baixar apt-version.txt"; exit 0; }
fi

REMOTE_DATE=$(tr -d -c '0-9' < "$TMP_VER")
LOCAL_DATE=$(tr -d -c '0-9' < "$LOCAL_FILE")

if [[ ! "$REMOTE_DATE" =~ ^[0-9]{8}$ ]]; then
    log "Data remota inválida: '$REMOTE_DATE' (esperado AAAAMMDD)"
    exit 0
fi

[ -z "$LOCAL_DATE" ] && LOCAL_DATE=0

if [ "$REMOTE_DATE" -gt "$LOCAL_DATE" ]; then
    log "Nova atualização detectada ($REMOTE_DATE > $LOCAL_DATE). Iniciando apt..."

    # Aguarda até 120s caso outro processo do apt/dpkg esteja travando o lock
    apt-get -o DPkg::Lock::Timeout=120 update -y >> "$LOG" 2>&1
    apt-get -o DPkg::Lock::Timeout=120 -y \
        -o Dpkg::Options::="--force-confdef" \
        -o Dpkg::Options::="--force-confold" \
        upgrade >> "$LOG" 2>&1
    apt-get -o DPkg::Lock::Timeout=120 autoremove -y >> "$LOG" 2>&1

    # Dispara também a verificação do wallpaper se já estiver instalada
    if [ -x "/usr/local/bin/lucas-wallpaper-check.sh" ]; then
        log "Disparando verificação do wallpaper..."
        /usr/local/bin/lucas-wallpaper-check.sh || log "Aviso: falha ao verificar wallpaper."
    fi

    # Só grava a nova data se todos os passos acima tiverem sucesso (devido ao set -e)
    echo "$REMOTE_DATE" > "$LOCAL_FILE"
    log "Atualização concluída com sucesso para a versão $REMOTE_DATE."
else
    log "Sistema já atualizado (versão $LOCAL_DATE)."
fi
EOF
chmod 755 "$SCRIPT_PATH"

cat > "$SERVICE_FILE" << 'EOF'
[Unit]
Description=Atualização Automática Controlada do Linux Mint
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/local/bin/auto-update-mint.sh
User=root
EOF

cat > "$TIMER_FILE" << 'EOF'
[Unit]
Description=Timer de verificação de atualizações do sistema (a cada 4 horas)

[Timer]
OnBootSec=3min
OnUnitActiveSec=4h
Persistent=true

[Install]
WantedBy=timers.target
EOF

systemctl daemon-reload
systemctl enable --now auto-update-mint.timer

echo "▶ Executando primeira verificação agora..."
"$SCRIPT_PATH"

echo "======================================================="
echo "✅ INSTALAÇÃO DO AUTO-UPDATE CONCLUÍDA"
echo "⏱️  Verificação automática: 3min após boot e a cada 4h"
echo "📝 Log: $LOG"
echo "======================================================="
