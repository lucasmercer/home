#!/bin/bash

# Pasta oculta na raiz do usuário (o ponto "." na frente esconde a pasta)
APP_DIR="$HOME/.sistema-matricula"
DESKTOP_DIR=$(xdg-user-dir DESKTOP)
MENU_DIR="$HOME/.local/share/applications"

BASE_URL="https://www.lucasleniar.com.br/mint/sistema"
ICON_URL="https://static.vecteezy.com/ti/vetor-gratis/t2/52685965-beneficios-inscricao-icone-projeto-gratis-vetor.jpg"
ICON_PATH="$APP_DIR/icone.jpg"

echo "=== Iniciando download e instalação offline ==="

# 1. Criar a pasta oculta e suas subpastas
mkdir -p "$APP_DIR/js"
mkdir -p "$APP_DIR/pdfs"
mkdir -p "$MENU_DIR"

# Lista de arquivos relativos à URL base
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

# 2. Baixar todos os arquivos mantendo a estrutura
for ARQ in "${ARQUIVOS[@]}"; do
    echo "Baixando: $ARQ..."
    if curl -fsSL "$BASE_URL/$ARQ" -o "$APP_DIR/$ARQ"; then
        echo "  [OK] Salvo em $APP_DIR/$ARQ"
    else
        echo "  [ERRO] Falha ao baixar $ARQ. Verifique sua conexão ou o endereço."
        exit 1
    fi
done

# 3. Baixar o ícone
echo "Baixando ícone do sistema..."
if curl -fsSL "$ICON_URL" -o "$ICON_PATH"; then
    echo "  [OK] Ícone salvo."
else
    echo "  [AVISO] Não foi possível baixar o ícone."
fi

# 4. Criar o atalho (.desktop) na Área de Trabalho e Menu Iniciar
DESKTOP_FILE="$DESKTOP_DIR/sistema-matricula.desktop"

cat <<EOF > "$DESKTOP_FILE"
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

# 5. Configurar permissões e confiança no Linux Mint
chmod +x "$DESKTOP_FILE"
cp "$DESKTOP_FILE" "$MENU_DIR/sistema-matricula.desktop"

if command -v gio &> /dev/null; then
    gio set "$DESKTOP_FILE" metadata::trusted true 2>/dev/null
fi

echo "=== Instalação concluída! ==="
echo "Todos os arquivos foram salvos na pasta oculta: $APP_DIR"
echo "Use o atalho 'Sistema matricula' na Área de Trabalho para abrir offline."