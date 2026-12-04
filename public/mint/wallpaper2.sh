#!/bin/bash
set -euo pipefail

if [ "$EUID" -ne 0 ]; then
    echo "❌ Execute como root: sudo bash $0"
    exit 1
fi

URL_IMAGEM="https://www.lucasleniar.com.br/mint/wallpaper.jpg"
DIR_BG="/usr/share/backgrounds/linuxmint"
DEST_DEFAULT="$DIR_BG/default_background.jpg"
DEST_MINT="$DIR_BG/linuxmint.jpg"

mkdir -p "$DIR_BG"

TMP_IMG=$(mktemp)
trap 'rm -f "$TMP_IMG"' EXIT

# 1. Baixa a imagem
if command -v curl >/dev/null 2>&1; then
    curl -fsSL --connect-timeout 15 --max-time 60 "$URL_IMAGEM" -o "$TMP_IMG"
else
    wget -q --timeout=15 --tries=2 -O "$TMP_IMG" "$URL_IMAGEM"
fi

if [ ! -s "$TMP_IMG" ]; then
    echo "❌ Erro: a imagem baixada está vazia."
    exit 1
fi

# 2. Remove arquivos/links antigos e substitui os dois arquivos padrão
rm -f "$DEST_DEFAULT" "$DEST_MINT"
install -m 644 "$TMP_IMG" "$DEST_DEFAULT"
install -m 644 "$TMP_IMG" "$DEST_MINT"

# 3. Força o recarregamento na sessão gráfica de todos os usuários logados
URI="file://$DEST_DEFAULT"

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
        runuser -u "$USERNAME" -- env \
            HOME="$USER_HOME" \
            XDG_RUNTIME_DIR="$uid_dir" \
            DBUS_SESSION_BUS_ADDRESS="unix:path=$uid_dir/bus" \
            DISPLAY=":0" \
            bash -c "
                if command -v gsettings >/dev/null 2>&1; then
                    if gsettings list-schemas 2>/dev/null | grep -q '^org\.cinnamon\.desktop\.background$'; then
                        gsettings set org.cinnamon.desktop.background picture-uri ''
                        gsettings set org.cinnamon.desktop.background picture-uri '$URI'
                        gsettings set org.cinnamon.desktop.background picture-options 'zoom'
                    fi
                    if gsettings list-schemas 2>/dev/null | grep -q '^org\.mate\.background$'; then
                        gsettings set org.mate.background picture-filename ''
                        gsettings set org.mate.background picture-filename '$DEST_DEFAULT'
                        gsettings set org.mate.background picture-options 'zoom'
                    fi
                fi
                if command -v xfconf-query >/dev/null 2>&1; then
                    for prop in \$(xfconf-query -c xfce4-desktop -l 2>/dev/null | grep -E 'last-image$|image-path$'); do
                        xfconf-query -c xfce4-desktop -p \"\$prop\" -s '$DEST_DEFAULT' 2>/dev/null || true
                    done
                fi
            " 2>/dev/null || true
    fi
done

echo "✅ Wallpaper substituído e aplicado com sucesso."
