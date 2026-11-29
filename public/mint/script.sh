#!/bin/bash

# URL base dos scripts
BASE_URL="https://www.lucasleniar.com.br/mint"

# Cores para o terminal
VERDE='\033[0;32m'
AZUL='\033[0;34m'
AMARELO='\033[1;33m'
VERMELHO='\033[0;31m'
NC='\033[0m' # Sem cor

# Função para baixar e executar um script remoto com sudo
executar_script() {
    local nome_script="$1"
    echo -e "\n${AMARELO}>>> Baixando e executando ${nome_script}...${NC}\n"
    
    if command -v wget >/dev/null 2>&1; then
        wget -qO- "${BASE_URL}/${nome_script}" | sudo bash
    elif command -v curl >/dev/null 2>&1; then
        curl -sSL "${BASE_URL}/${nome_script}" | sudo bash
    else
        echo -e "${VERMELHO}Erro: nem wget nem curl estão instalados.${NC}"
        return 1
    fi

    echo -e "\n${VERDE}>>> Execução de ${nome_script} finalizada.${NC}"
    echo -n "Pressione [ENTER] para voltar ao menu..."
    read -r < /dev/tty
}

# Loop principal do menu
while true; do
    clear
    echo -e "${AZUL}==========================================${NC}"
    echo -e "${AZUL}          INSTALAÇÃO DE SCRIPTS           ${NC}"
    echo -e "${AZUL}==========================================${NC}"
    echo ""
    echo -e "  ${VERDE}[1]${NC} Executar wallpaper.sh"
    echo -e "  ${VERDE}[2]${NC} Executar update.sh"
    echo -e "  ${VERDE}[3]${NC} Executar ponto.sh"
    echo -e "  ${AMARELO}[4]${NC} Executar TODOS em sequência"
    echo ""
    echo -e "  ${VERMELHO}[0]${NC} Sair"
    echo ""
    echo -e "${AZUL}==========================================${NC}"
    echo -n "Escolha uma opção: "
    
    read -r opcao < /dev/tty

    case "$opcao" in
        1)
            executar_script "wallpaper.sh"
            ;;
        2)
            executar_script "update.sh"
            ;;
        3)
            executar_script "ponto.sh"
            ;;
        4)
            executar_script "wallpaper.sh"
            executar_script "update.sh"
            executar_script "ponto.sh"
            ;;
        0)
            echo -e "\n${VERDE}Saindo...${NC}"
            exit 0
            ;;
        *)
            echo -e "\n${VERMELHO}Opção inválida! Tente novamente.${NC}"
            sleep 1.5
            ;;
    esac
done