# 🛠️ Guia de Configuração do MySQL

## 📋 Pré-requisitos

Certifique-se de que o MySQL está instalado e rodando no seu sistema. Você pode verificar com:

```bash
mysql --version
```

Se não estiver instalado, você pode instalar:

### macOS (usando Homebrew)
```bash
brew install mysql
brew services start mysql
```

## 🔧 Passos para Configuração

### 1. Acessar o MySQL

Abra o terminal e acesse o MySQL como root:

```bash
mysql -u root -p
```

Se for a primeira vez ou não tiver senha configurada, apenas pressione Enter quando pedir a senha.

### 2. Criar o Banco de Dados

Execute os seguintes comandos SQL:

```sql
-- Criar o banco de dados
CREATE DATABASE IF NOT EXISTS controle_produtos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar o banco de dados
USE controle_produtos;

-- Criar a tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    produto VARCHAR(255) NOT NULL,
    defeito TEXT NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    entrada DATE NOT NULL,
    entrega DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'Pendente',
    prioridade VARCHAR(20) DEFAULT 'Normal',
    observacoes TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_prioridade (prioridade),
    INDEX idx_cliente (cliente)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Verificar se a tabela foi criada
SHOW TABLES;
```

### 3. Configurar o arquivo `.env`

Edite o arquivo `.env` na raiz do projeto com suas credenciais do MySQL:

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
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500,https://victorhugoaurelianocoltro.github.io
```

**IMPORTANTE:** 
- Se você não tem senha configurada no MySQL, deixe `DB_PASSWORD=` vazio
- Se você tem senha, coloque ela em `DB_PASSWORD=sua_senha`

### 4. Testar a Conexão

Depois de configurar o `.env`, inicie o servidor:

```bash
npm start
```

Você deve ver a mensagem:
```
✅ Conectado ao banco de dados MySQL
📁 Database: controle_produtos
```

## 🔍 Problemas Comuns

### Erro: "Access denied for user 'root'@'localhost'"

**Solução:** Configure a senha corretamente no arquivo `.env` ou crie um novo usuário MySQL:

```sql
-- Criar novo usuário (substitua 'senha123' pela sua senha)
CREATE USER 'api_user'@'localhost' IDENTIFIED BY 'senha123';

-- Dar permissões ao usuário
GRANT ALL PRIVILEGES ON controle_produtos.* TO 'api_user'@'localhost';

-- Aplicar as mudanças
FLUSH PRIVILEGES;
```

Depois atualize o `.env`:
```env
DB_USER=api_user
DB_PASSWORD=senha123
```

### Erro: "Unknown database 'controle_produtos'"

**Solução:** Execute o comando para criar o banco de dados:

```sql
CREATE DATABASE controle_produtos;
```

### MySQL não está rodando

**Solução (macOS):**
```bash
brew services start mysql
```

**Solução (Linux):**
```bash
sudo systemctl start mysql
```

## 📊 Dados de Exemplo (Opcional)

Se quiser adicionar dados de exemplo, execute:

```sql
USE controle_produtos;

INSERT INTO produtos (cliente, telefone, produto, defeito, valor, entrada, entrega, status, prioridade, observacoes) VALUES
('João Silva', '(11) 98765-4321', 'iPhone 13 Pro', 'Tela quebrada', 450.00, '2024-10-10', '2024-10-17', 'Em andamento', 'Alta', 'Cliente solicitou urgência'),
('Maria Santos', '(11) 91234-5678', 'Samsung Galaxy S21', 'Bateria não carrega', 280.00, '2024-10-11', '2024-10-18', 'Pendente', 'Normal', 'Verificar conector de carga'),
('Carlos Oliveira', '(11) 99876-5432', 'Notebook Dell Inspiron', 'Não liga', 350.00, '2024-10-12', '2024-10-19', 'Aguardando peça', 'Alta', 'Aguardando chegada da placa-mãe'),
('Ana Costa', '(11) 93456-7890', 'iPad Air', 'Touch screen não responde', 520.00, '2024-10-08', '2024-10-15', 'Concluído', 'Normal', 'Peça substituída com sucesso');
```

## ✅ Verificação Final

Teste a API acessando:
- http://localhost:3000 - Documentação
- http://localhost:3000/api/produtos - Listar produtos
- http://localhost:3000/api/status - Status da API

## 🎉 Pronto!

Sua API agora está usando MySQL ao invés de SQLite!
