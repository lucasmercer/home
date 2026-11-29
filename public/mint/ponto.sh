#!/bin/bash
# ============================================================================
# Instalador de Atalho do Registro de Ponto (Modo Anônimo) - Linux Mint
# Executar com: sudo bash ponto.sh
# ============================================================================

set -euo pipefail

if [ "$EUID" -ne 0 ]; then
    echo "❌ Execute como administrador: sudo bash ponto.sh"
    exit 1
fi

LAUNCHER="/usr/local/bin/abrir-ponto.sh"
DESKTOP_FILENAME="Registro-Ponto.desktop"
ICON_URL="https://www.lucasleniar.com.br/mint/ponto.jpg"
ICON_DIR="/usr/local/share/icons"
ICON_PATH="$ICON_DIR/ponto.jpg"
ICON_VALUE="preferences-system-time"

# 1. Baixa e salva o ícone localmente para uso offline
mkdir -p "$ICON_DIR"
TMP_ICON=$(mktemp)
trap 'rm -f "$TMP_ICON"' EXIT

if command -v curl >/dev/null 2>&1; then
    curl -fsSL --connect-timeout 15 --max-time 30 "$ICON_URL" -o "$TMP_ICON" || true
elif command -v wget >/dev/null 2>&1; then
    wget -q --timeout=15 --tries=2 -O "$TMP_ICON" "$ICON_URL" || true
fi

if [ -s "$TMP_ICON" ]; then
    install -m 644 "$TMP_ICON" "$ICON_PATH"
    ICON_VALUE="$ICON_PATH"
    echo "✅ Ícone salvo localmente em: $ICON_PATH"
else
    echo "⚠️  Não foi possível baixar o ícone. Usando ícone padrão do sistema."
fi

# 2. Cria o lançador global que detecta o navegador padrão (Chrome ou Firefox)
cat > "$LAUNCHER" << 'EOF'
#!/bin/bash
URL="https://registrofrequenciaseed.paas.pr.gov.br/registro-ponto"
DEFAULT_BROWSER=$(xdg-settings get default-web-browser 2>/dev/null || true)

open_chrome() {
    if command -v google-chrome >/dev/null 2>&1; then
        exec google-chrome --incognito "$URL"
    elif command -v google-chrome-stable >/dev/null 2>&1; then
        exec google-chrome-stable --incognito "$URL"
    fi
    return 1
}

open_firefox() {
    if command -v firefox >/dev/null 2>&1; then
        exec firefox --private-window "$URL"
    fi
    return 1
}

# Prioriza o navegador padrão do usuário
case "$DEFAULT_BROWSER" in
    *chrome*)
        open_chrome || open_firefox
        ;;
    *firefox*)
        open_firefox || open_chrome
        ;;
    *)
        # Fallback caso o navegador padrão seja outro ou não esteja definido
        open_chrome || open_firefox || exec xdg-open "$URL"
        ;;
esac
EOF
chmod 755 "$LAUNCHER"

# 3. Função para gerar o arquivo .desktop em um diretório de destino
criar_atalho() {
    local dest_dir="$1"
    local owner="${2:-}"
    local desktop_file="$dest_dir/$DESKTOP_FILENAME"

    cat > "$desktop_file" << EOF
[Desktop Entry]
Version=1.0
Type=Application
Name=Registro de Ponto
Comment=Abrir Registro de Ponto SEED-PR em guia anônima
Exec=/usr/local/bin/abrir-ponto.sh
Icon=$ICON_VALUE
Terminal=false
Categories=Network;WebBrowser;
EOF

    chmod 755 "$desktop_file"
    if [ -n "$owner" ]; then
        chown "$owner:$owner" "$desktop_file"
    fi
}

# 4. Instala na Área de Trabalho de todos os usuários humanos (UID >= 1000)
CRIADOS=0
while IFS=: read -r username _ uid _ _ home_dir _; do
    [ "$uid" -ge 1000 ] 2>/dev/null || continue
    [ "$username" != "nobody" ] || continue
    [ -d "$home_dir" ] || continue

    # Detecta se o diretório é "Área de Trabalho" (PT-BR) ou "Desktop" (EN)
    TARGET_DESKTOP=""
    if [ -d "$home_dir/Área de Trabalho" ]; then
        TARGET_DESKTOP="$home_dir/Área de Trabalho"
    elif [ -d "$home_dir/Desktop" ]; then
        TARGET_DESKTOP="$home_dir/Desktop"
    fi

    if [ -n "$TARGET_DESKTOP" ]; then
        criar_atalho "$TARGET_DESKTOP" "$username"
        echo "✅ Atalho criado para $username em: $TARGET_DESKTOP/$DESKTOP_FILENAME"
        CRIADOS=$((CRIADOS + 1))
    fi
done < /etc/passwd

# 5. Garante o atalho também no menu de aplicativos (para todos os usuários)
criar_atalho "/usr/share/applications"

echo "======================================================="
echo "✅ INSTALAÇÃO CONCLUÍDA ($CRIADOS área(s) de trabalho atualizada(s))"
echo "🌐 URL: https://registrofrequenciaseed.paas.pr.gov.br/registro-ponto"
echo "🖼️  Ícone offline: $ICON_VALUE"
echo "🕵️  Modo: Guia anônima automática (Chrome ou Firefox padrão)"
echo "======================================================="
