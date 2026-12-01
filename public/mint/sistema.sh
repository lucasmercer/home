#!/bin/bash

# Garante execução como root
if [ "$EUID" -ne 0 ]; then
    echo "Execute este script com sudo: sudo bash $0"
    exit 1
fi

APP_DIR="/opt/sistema-matricula"
GLOBAL_DESKTOP="/usr/share/applications/sistema-matricula.desktop"
AUTOSTART_SCRIPT="/usr/local/bin/copiar-atalho-matricula.sh"
AUTOSTART_DESKTOP="/etc/xdg/autostart/copiar-atalho-matricula.desktop"

BASE_URL="https://www.lucasleniar.com.br/mint/sistema"
ICON_URL="https://static.vecteezy.com/ti/vetor-gratis/t2/52685965-beneficios-inscricao-icone-projeto-gratis-vetor.jpg"
ICON_PATH="$APP_DIR/icone.jpg"

echo "=== Iniciando instalação global (todos os usuários + Convidado) ==="

# 1. Criar pastas globais
mkdir -p "$APP_DIR/js"
mkdir -p "$APP_DIR/pdfs"

ARQUIVOS=(
    "index.html"
    "js/app.js"
    "js/dados-pdfs.js"
    "js/stamps.js"
    "js/vendor.js"
    "pdfs/FICHA_DE_SAUDE_2025.pdf"
    "pdfs/REQUERIMENTO_DE_RENOVACAO_MATRICULA_2027.pdf"
    "pdfs/REQUERIMENTO_MATRICULA_2027.pdf"
    "pdfs/TERMO_CIVICO.pdf"
    "pdfs/TERMO_USO_DE_IMAGEM_2027.pdf"
)

# 2. Baixar arquivos do sistema
for ARQ in "${ARQUIVOS[@]}"; do
    echo "Baixando: $ARQ..."
    if ! curl -fsSL "$BASE_URL/$ARQ" -o "$APP_DIR/$ARQ"; then
        echo "  [ERRO] Falha ao baixar $ARQ."
        exit 1
    fi
done

# 3. Baixar ícone
echo "Baixando ícone..."
curl -fsSL "$ICON_URL" -o "$ICON_PATH" || echo "  [AVISO] Não foi possível baixar o ícone."

# Permissão de leitura e navegação para todos os usuários (incluindo Convidado)
chmod -R a+rX "$APP_DIR"

# 4. Criar atalho global no Menu Iniciar
cat <<EOF > "$GLOBAL_DESKTOP"
[Desktop Entry]
Version=1.0
Type=Application
Name=Sistema matricula
Comment=Sistema Offline de Matrículas e Documentos
Exec=xdg-open "$APP_DIR/index.html"
Icon=$ICON_PATH
Terminal=false
Categories=Office;Education;
EOF

chmod 755 "$GLOBAL_DESKTOP"

# 5. Copiar atalho para a Área de Trabalho de todos os usuários existentes em /home
for USER_HOME in /home/*; do
    [ -d "$USER_HOME" ] || continue
    USERNAME=$(basename "$USER_HOME")

    # Ignora pastas que não são usuários reais
    id "$USERNAME" &>/dev/null || continue

    # Detecta se a pasta é "Área de Trabalho" ou "Desktop"
    if [ -d "$USER_HOME/Área de Trabalho" ]; then
        DEST="$USER_HOME/Área de Trabalho"
    elif [ -d "$USER_HOME/Desktop" ]; then
        DEST="$USER_HOME/Desktop"
    else
        continue
    fi

    cp "$GLOBAL_DESKTOP" "$DEST/sistema-matricula.desktop"
    chown "$USERNAME:$USERNAME" "$DEST/sistema-matricula.desktop"
    chmod 755 "$DEST/sistema-matricula.desktop"
    echo "  [OK] Atalho criado para: $USERNAME ($DEST)"
done

# 6. Configurar autostart para Sessão Convidado e novos usuários
cat <<'EOF' > "$AUTOSTART_SCRIPT"
#!/bin/bash
DEST=$(xdg-user-dir DESKTOP 2>/dev/null)
if [ -n "$DEST" ] && [ -d "$DEST" ] && [ ! -f "$DEST/sistema-matricula.desktop" ]; then
    cp /usr/share/applications/sistema-matricula.desktop "$DEST/sistema-matricula.desktop"
    chmod +x "$DEST/sistema-matricula.desktop"
    if command -v gio &> /dev/null; then
        gio set "$DEST/sistema-matricula.desktop" metadata::trusted true 2>/dev/null
    fi
fi
EOF

chmod 755 "$AUTOSTART_SCRIPT"

cat <<EOF > "$AUTOSTART_DESKTOP"
[Desktop Entry]
Type=Application
Name=Atalho Sistema Matricula
Exec=$AUTOSTART_SCRIPT
Hidden=false
NoDisplay=true
X-GNOME-Autostart-enabled=true
EOF

chmod 644 "$AUTOSTART_DESKTOP"

echo "=== Instalação global concluída! ==="
