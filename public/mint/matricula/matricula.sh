#!/usr/bin/env bash
# ==============================================================================
# Instalador / Atualizador — Sistema Offline de Matrículas e Documentos SEED-PR
# Linux Mint 22.1 Cinnamon (ou superior)
#
# Uso online (terminal):
#   curl -fsSL https://www.lucasleniar.com.br/mint/matricula/matricula.sh | bash
#
# Uso local/offline (na mesma pasta de index.html, js/ e pdfs/):
#   bash matricula.sh
#
# Desinstalar:
#   bash matricula.sh --desinstalar
# ==============================================================================
set -euo pipefail

BASE_URL="${MATRICULA_BASE_URL:-https://www.lucasleniar.com.br/mint/matricula}"
DESTINO="/opt/sistema-matricula"
ATALHO_NOME="sistema-matricula.desktop"

JS_FILES=(
  "app.js"
  "dados-pdfs.js"
  "stamps.js"
  "vendor.js"
)

PDF_FILES=(
  "FICHA_DE_SAUDE_2025.pdf"
  "TERMO_USO_DE_IMAGEM_2027.pdf"
  "TERMO_CIVICO.pdf"
  "REQUERIMENTO_DE_RENOVACAO_MATRICULA_2027.pdf"
  "REQUERIMENTO_MATRICULA_2027.pdf"
)

# Detecta o usuário real mesmo se executado via sudo
if [ -n "${SUDO_USER:-}" ] && [ "$SUDO_USER" != "root" ]; then
  REAL_USER="$SUDO_USER"
  REAL_HOME="$(getent passwd "$SUDO_USER" | cut -d: -f6)"
else
  REAL_USER="$(id -un)"
  REAL_HOME="$HOME"
fi

run_as_user() {
  if [ "$(id -u)" -eq 0 ] && [ "$REAL_USER" != "root" ]; then
    sudo -u "$REAL_USER" "$@"
  else
    "$@"
  fi
}

run_as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    bash -c "$1"
  elif [ -t 0 ] && command -v sudo >/dev/null 2>&1; then
    sudo bash -c "$1"
  elif [ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ] && command -v pkexec >/dev/null 2>&1; then
    pkexec bash -c "$1"
  elif [ -r /dev/tty ] && command -v sudo >/dev/null 2>&1; then
    sudo bash -c "$1" </dev/tty
  elif command -v pkexec >/dev/null 2>&1; then
    pkexec bash -c "$1"
  elif command -v sudo >/dev/null 2>&1; then
    sudo bash -c "$1"
  else
    echo "Erro: é necessário 'sudo' ou 'pkexec' para instalar em $DESTINO." >&2
    exit 1
  fi
}

notify_info() {
  local title="$1"
  local msg="$2"
  echo -e "\n[$title]\n$msg\n"
  if [ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ] && command -v zenity >/dev/null 2>&1; then
    run_as_user zenity --info --title="$title" --text="$msg" 2>/dev/null || true
  fi
}

notify_error() {
  local msg="$1"
  echo -e "\nErro: $msg\n" >&2
  if [ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ] && command -v zenity >/dev/null 2>&1; then
    run_as_user zenity --error --title="Erro na instalação" --text="$msg" 2>/dev/null || true
  fi
  exit 1
}

DESKTOP_DIR="$(run_as_user xdg-user-dir DESKTOP 2>/dev/null || true)"
if [ -z "$DESKTOP_DIR" ] || [ "$DESKTOP_DIR" = "$REAL_HOME" ]; then
  if [ -d "$REAL_HOME/Área de Trabalho" ]; then
    DESKTOP_DIR="$REAL_HOME/Área de Trabalho"
  else
    DESKTOP_DIR="$REAL_HOME/Desktop"
  fi
fi
MENU_DIR="$REAL_HOME/.local/share/applications"

# Modo desinstalação
if [ "${1:-}" = "--desinstalar" ] || [ "${1:-}" = "--uninstall" ]; then
  echo "Removendo Sistema matricula..."
  run_as_root "rm -rf '$DESTINO'"
  rm -f "$DESKTOP_DIR/$ATALHO_NOME" "$MENU_DIR/$ATALHO_NOME"
  run_as_user update-desktop-database "$MENU_DIR" 2>/dev/null || true
  notify_info "Desinstalação concluída" "O Sistema matricula foi removido de $DESTINO e os atalhos foram apagados."
  exit 0
fi

download_file() {
  local url="$1"
  local out="$2"
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL --retry 3 --connect-timeout 15 "$url" -o "$out"
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "$out" --tries=3 --timeout=15 "$url"
  else
    notify_error "Nenhum utilitário de download encontrado (instale 'curl' ou 'wget')."
  fi
}

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

mkdir -p "$TMP_DIR/js" "$TMP_DIR/pdfs"

# Detecta se o script está rodando localmente ao lado de index.html (modo 100% offline)
SCRIPT_DIR=""
if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/index.html" ] && [ -d "$SCRIPT_DIR/js" ] && [ -d "$SCRIPT_DIR/pdfs" ]; then
  echo "Arquivos locais encontrados em $SCRIPT_DIR. Instalando em modo offline..."
  cp -f "$SCRIPT_DIR/index.html" "$TMP_DIR/index.html"
  cp -rf "$SCRIPT_DIR/js/." "$TMP_DIR/js/"
  cp -rf "$SCRIPT_DIR/pdfs/." "$TMP_DIR/pdfs/"
else
  echo "Baixando Sistema Offline de Matrículas de $BASE_URL ..."
  echo " -> index.html"
  download_file "$BASE_URL/index.html" "$TMP_DIR/index.html" \
    || notify_error "Falha ao baixar $BASE_URL/index.html.\nVerifique sua conexão com a internet e se os arquivos estão publicados no servidor."

  for f in "${JS_FILES[@]}"; do
    echo " -> js/$f"
    download_file "$BASE_URL/js/$f" "$TMP_DIR/js/$f" \
      || notify_error "Falha ao baixar $BASE_URL/js/$f"
  done

  for f in "${PDF_FILES[@]}"; do
    echo " -> pdfs/$f"
    download_file "$BASE_URL/pdfs/$f" "$TMP_DIR/pdfs/$f" \
      || notify_error "Falha ao baixar $BASE_URL/pdfs/$f"
  done
fi

# Valida se o index.html e os PDFs baixados são válidos antes de copiar para /opt
if ! grep -qi "<!doctype html" "$TMP_DIR/index.html"; then
  notify_error "O arquivo index.html obtido não parece ser um HTML válido. Instalação cancelada."
fi

for f in "${PDF_FILES[@]}"; do
  if [ ! -s "$TMP_DIR/pdfs/$f" ] || [ "$(head -c 5 "$TMP_DIR/pdfs/$f" 2>/dev/null || true)" != "%PDF-" ]; then
    notify_error "O arquivo pdfs/$f obtido não parece ser um PDF válido. Instalação cancelada."
  fi
done

echo "Instalando arquivos em $DESTINO ..."
run_as_root "
  mkdir -p '$DESTINO/js' '$DESTINO/pdfs'
  cp -f '$TMP_DIR/index.html' '$DESTINO/index.html'
  cp -rf '$TMP_DIR/js/.' '$DESTINO/js/'
  cp -rf '$TMP_DIR/pdfs/.' '$DESTINO/pdfs/'
  chmod -R a+rX '$DESTINO'
"

echo "Criando atalho na Área de Trabalho e no Menu Iniciar..."
run_as_user mkdir -p "$DESKTOP_DIR" "$MENU_DIR"

ATALHO_CONTEUDO='[Desktop Entry]
Version=1.0
Type=Application
Name=Sistema matricula
Comment=Sistema Offline de Matrículas e Documentos
Exec=xdg-open "/opt/sistema-matricula/index.html"
Icon=calibre-gui
Terminal=false
Categories=Office;Education;'

printf '%s\n' "$ATALHO_CONTEUDO" > "$TMP_DIR/$ATALHO_NOME"
cp -f "$TMP_DIR/$ATALHO_NOME" "$DESKTOP_DIR/$ATALHO_NOME"
cp -f "$TMP_DIR/$ATALHO_NOME" "$MENU_DIR/$ATALHO_NOME"

if [ "$(id -u)" -eq 0 ] && [ "$REAL_USER" != "root" ]; then
  chown "$REAL_USER:$REAL_USER" "$DESKTOP_DIR/$ATALHO_NOME" "$MENU_DIR/$ATALHO_NOME"
fi

chmod +x "$DESKTOP_DIR/$ATALHO_NOME" "$MENU_DIR/$ATALHO_NOME"

# Marca o atalho como confiável no Linux Mint Cinnamon (evita aviso de lançador não confiável)
run_as_user gio set "$DESKTOP_DIR/$ATALHO_NOME" metadata::trusted true 2>/dev/null || true
run_as_user update-desktop-database "$MENU_DIR" 2>/dev/null || true

notify_info "Instalação concluída" \
  "Sistema matricula instalado com sucesso em:\n$DESTINO\n\nAtalho criado na Área de Trabalho e no Menu Iniciar.\nA partir de agora o sistema funciona 100% offline."
