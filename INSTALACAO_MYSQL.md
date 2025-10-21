# 🗄️ Guia de Instalação e Configuração do MySQL

## 📋 Índice

1. [Instalação do MySQL](#1-instalação-do-mysql)
2. [Configuração Inicial](#2-configuração-inicial)
3. [Criação do Banco de Dados](#3-criação-do-banco-de-dados)
4. [Configuração da API](#4-configuração-da-api)
5. [Instalação das Dependências](#5-instalação-das-dependências)
6. [Iniciar a API](#6-iniciar-a-api)
7. [Solução de Problemas](#7-solução-de-problemas)

---

## 1. Instalação do MySQL

### No macOS:

**Opção 1: Usando Homebrew (Recomendado)**
```bash
# Instalar Homebrew (se ainda não tiver)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalar MySQL
brew install mysql

# Iniciar o serviço MySQL
brew services start mysql
```

**Opção 2: Download Direto**
1. Acesse: https://dev.mysql.com/downloads/mysql/
2. Baixe o instalador DMG para macOS
3. Execute o instalador e siga as instruções
4. Anote a senha temporária que aparece na instalação

### No Windows:

1. Acesse: https://dev.mysql.com/downloads/installer/
2. Baixe o MySQL Installer
3. Execute o instalador
4. Escolha "Developer Default" ou "Server only"
5. Siga as instruções do instalador
6. Configure uma senha para o usuário root

### No Linux (Ubuntu/Debian):

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation
```

---

## 2. Configuração Inicial

### Acessar o MySQL pela primeira vez:

```bash
# No Mac/Linux
mysql -u root -p

# No Windows (via MySQL Command Line Client)
# Abra o programa "MySQL Command Line Client" e digite sua senha
```

### Criar usuário (opcional, mas recomendado):

```sql
-- Dentro do MySQL
CREATE USER 'api_user'@'localhost' IDENTIFIED BY 'sua_senha_segura';
GRANT ALL PRIVILEGES ON controle_produtos.* TO 'api_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 3. Criação do Banco de Dados

Você tem **2 opções** para criar o banco de dados:

### Opção 1: Executar o script SQL (Recomendado)

```bash
# No terminal (fora do MySQL)
mysql -u root -p < setup-database.sql
```

Este comando irá:
- ✅ Criar o banco de dados `controle_produtos`
- ✅ Criar a tabela `produtos`
- ✅ Inserir 4 produtos de exemplo

### Opção 2: Manualmente via MySQL

```bash
# Entrar no MySQL
mysql -u root -p

# Dentro do MySQL, executar:
```

```sql
CREATE DATABASE controle_produtos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE controle_produtos;

CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    produto VARCHAR(255) NOT NULL,
    defeito TEXT NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    entrada DATE NOT NULL,
    entrega DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'Pendente',
    prioridade VARCHAR(50) DEFAULT 'Normal',
    observacoes TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

EXIT;
```

---

## 4. Configuração da API

### Editar o arquivo `.env`

Abra o arquivo `.env` na raiz do projeto e configure:

```env
# Configurações do Servidor
PORT=3000
NODE_ENV=development

# Configurações do Banco de Dados MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=controle_produtos

# Configurações de CORS
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

**IMPORTANTE:** Substitua os valores conforme sua configuração:

- `DB_HOST`: Normalmente é `localhost`
- `DB_USER`: Por padrão é `root` (ou o usuário que você criou)
- `DB_PASSWORD`: A senha que você definiu na instalação do MySQL
- `DB_NAME`: `controle_produtos` (já criado no passo anterior)

---

## 5. Instalação das Dependências

No terminal, na pasta do projeto, execute:

```bash
# Remover node_modules antigo (se existir)
rm -rf node_modules package-lock.json

# Instalar as dependências atualizadas
npm install
```

Isso irá instalar o pacote `mysql2` e todas as outras dependências necessárias.

---

## 6. Iniciar a API

```bash
# Modo normal
npm start

# Modo desenvolvimento (com auto-reload)
npm run dev
```

### ✅ Saída Esperada:

```
✅ Conectado ao banco de dados MySQL
✅ Tabela de produtos inicializada
✅ 4 produtos de exemplo inseridos (se tabela estava vazia)
[Server] API rodando na porta 3000
```

### ❌ Se aparecer erro de conexão:

- Verifique se o MySQL está rodando
- Confirme se as credenciais no `.env` estão corretas
- Verifique se o banco de dados `controle_produtos` foi criado

---

## 7. Solução de Problemas

### Problema: "ER_ACCESS_DENIED_ERROR"

**Causa:** Senha incorreta ou usuário não autorizado.

**Solução:**
```bash
# Resetar senha do root no MySQL
mysql -u root

# Dentro do MySQL:
ALTER USER 'root'@'localhost' IDENTIFIED BY 'nova_senha';
FLUSH PRIVILEGES;
EXIT;
```

Depois atualize a senha no arquivo `.env`.

---

### Problema: "ECONNREFUSED"

**Causa:** MySQL não está rodando.

**Solução:**

**No Mac:**
```bash
brew services start mysql
```

**No Windows:**
- Abra "Serviços" (services.msc)
- Procure por "MySQL"
- Clique em "Iniciar"

**No Linux:**
```bash
sudo systemctl start mysql
```

---

### Problema: "ER_BAD_DB_ERROR"

**Causa:** Banco de dados não existe.

**Solução:**
```bash
mysql -u root -p < setup-database.sql
```

---

### Verificar se o MySQL está rodando:

**Mac/Linux:**
```bash
mysql -u root -p -e "SELECT VERSION();"
```

**Resultado esperado:**
```
+-------------------------+
| VERSION()               |
+-------------------------+
| 8.0.35                  |
+-------------------------+
```

---

### Verificar se o banco foi criado:

```bash
mysql -u root -p -e "SHOW DATABASES;"
```

Você deve ver `controle_produtos` na lista.

---

### Verificar se a tabela foi criada:

```bash
mysql -u root -p controle_produtos -e "SHOW TABLES;"
```

Você deve ver a tabela `produtos`.

---

### Verificar produtos cadastrados:

```bash
mysql -u root -p controle_produtos -e "SELECT * FROM produtos;"
```

---

## 🔒 Dicas de Segurança

1. **Nunca commite o arquivo `.env`** com suas senhas para o Git
   - O arquivo `.gitignore` já está configurado para isso

2. **Use senhas fortes** para o MySQL em produção

3. **Crie um usuário específico** para a aplicação ao invés de usar root:
   ```sql
   CREATE USER 'api_user'@'localhost' IDENTIFIED BY 'senha_forte_123';
   GRANT ALL PRIVILEGES ON controle_produtos.* TO 'api_user'@'localhost';
   ```

4. **Backup regular** do banco de dados:
   ```bash
   mysqldump -u root -p controle_produtos > backup.sql
   ```

---

## 📚 Comandos Úteis do MySQL

```bash
# Fazer backup do banco
mysqldump -u root -p controle_produtos > backup.sql

# Restaurar backup
mysql -u root -p controle_produtos < backup.sql

# Ver todos os usuários
mysql -u root -p -e "SELECT User, Host FROM mysql.user;"

# Ver status do MySQL
mysql -u root -p -e "STATUS;"

# Parar o MySQL
# Mac: brew services stop mysql
# Linux: sudo systemctl stop mysql
```

---

## ✅ Checklist Rápido

Antes de iniciar a API, certifique-se de que:

- [ ] MySQL está instalado
- [ ] MySQL está rodando
- [ ] Banco de dados `controle_produtos` foi criado
- [ ] Tabela `produtos` foi criada
- [ ] Arquivo `.env` está configurado corretamente
- [ ] Dependências foram instaladas (`npm install`)
- [ ] Teste a conexão: `mysql -u root -p`

---

## 🎉 Tudo Pronto!

Agora você pode:

1. **Iniciar a API**: `npm start`
2. **Testar no Postman**: Siga o guia `GUIA_POSTMAN.md`
3. **Ver os dados**: Acesse `http://localhost:3000/api/produtos`

**Qualquer dúvida, verifique a seção de Solução de Problemas acima!**
