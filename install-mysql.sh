#!/bin/bash

# Script de instalação automática do MySQL
# Execute com: bash install-mysql.sh

set -e  # Parar em caso de erro

echo "═══════════════════════════════════════════════════════════"
echo "🚀 Instalação Automática do MySQL para API RepairPro"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Cores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar se já tem MySQL instalado
if command -v mysql &> /dev/null; then
    echo -e "${GREEN}✅ MySQL já está instalado!${NC}"
    mysql --version
else
    echo -e "${YELLOW}📦 Instalando MySQL...${NC}"
    
    # Corrigir permissões do Homebrew
    echo -e "${YELLOW}🔧 Corrigindo permissões do Homebrew...${NC}"
    sudo chown -R $(whoami) /usr/local/Cellar /usr/local/Homebrew /usr/local/bin /usr/local/lib /usr/local/share 2>/dev/null || true
    
    # Instalar MySQL
    echo -e "${YELLOW}📥 Baixando e instalando MySQL...${NC}"
    brew install mysql
    
    echo -e "${GREEN}✅ MySQL instalado com sucesso!${NC}"
fi

# Iniciar serviço MySQL
echo -e "${YELLOW}🔄 Iniciando serviço MySQL...${NC}"
brew services start mysql
sleep 3

# Verificar se MySQL está rodando
if brew services list | grep -q "mysql.*started"; then
    echo -e "${GREEN}✅ MySQL está rodando!${NC}"
else
    echo -e "${RED}❌ Erro ao iniciar MySQL${NC}"
    exit 1
fi

# Criar banco de dados
echo -e "${YELLOW}🗄️  Criando banco de dados...${NC}"
if mysql -u root < setup-database.sql 2>/dev/null; then
    echo -e "${GREEN}✅ Banco de dados criado com sucesso!${NC}"
else
    echo -e "${YELLOW}⚠️  Tentando criar banco com configuração alternativa...${NC}"
    mysql -u root --password="" < setup-database.sql 2>/dev/null || {
        echo -e "${RED}❌ Erro ao criar banco de dados${NC}"
        echo -e "${YELLOW}💡 Execute manualmente: mysql -u root < setup-database.sql${NC}"
    }
fi

# Atualizar arquivo .env (senha vazia para MySQL local)
echo -e "${YELLOW}📝 Atualizando arquivo .env...${NC}"
if [ -f .env ]; then
    # Garantir que DB_PASSWORD está vazio (MySQL sem senha por padrão no Mac)
    sed -i '' 's/^DB_PASSWORD=.*/DB_PASSWORD=/' .env
    echo -e "${GREEN}✅ Arquivo .env atualizado!${NC}"
fi

echo ""
echo "═══════════════════════════════════════════════════════════"
echo -e "${GREEN}🎉 INSTALAÇÃO CONCLUÍDA COM SUCESSO!${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "📊 Informações do Banco de Dados:"
echo "   Host: localhost"
echo "   User: root"
echo "   Password: (vazio)"
echo "   Database: controle_produtos"
echo ""
echo "🚀 Próximos passos:"
echo "   1. A API já pode ser iniciada: npm run dev"
echo "   2. Acesse: http://localhost:3000"
echo "   3. Teste no Postman (veja GUIA_POSTMAN.md)"
echo ""
echo "═══════════════════════════════════════════════════════════"
