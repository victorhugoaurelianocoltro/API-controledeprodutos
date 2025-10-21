# 🚀 API de Controle de Produtos - RepairPro (MySQL)

API REST completa para gerenciamento de produtos/serviços de reparo, construída com Node.js, Express e **MySQL**.

## 📦 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MySQL** - Banco de dados relacional
- **mysql2** - Driver MySQL com suporte a Promises
- **CORS** - Controle de acesso
- **dotenv** - Gerenciamento de variáveis de ambiente

---

## 🗂️ Estrutura do Projeto

```
api-controleprodutos/
├── controllers/
│   └── produtosController.js    # Lógica de negócio
├── routes/
│   └── produtosRoutes.js        # Definição de rotas
├── database.js                  # Configuração MySQL
├── server.js                    # Servidor Express
├── setup-database.sql           # Script de criação do banco
├── .env                         # Configurações (NÃO COMMITAR)
├── package.json                 # Dependências
├── INSTALACAO_MYSQL.md          # Guia de instalação MySQL
├── GUIA_POSTMAN.md              # Guia para testar no Postman
└── README_MYSQL.md              # Este arquivo
```

---

## ⚙️ Instalação

### 1. Instalar o MySQL

Siga o guia detalhado em **[INSTALACAO_MYSQL.md](./INSTALACAO_MYSQL.md)**

### 2. Criar o Banco de Dados

```bash
mysql -u root -p < setup-database.sql
```

### 3. Configurar Variáveis de Ambiente

Edite o arquivo `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=controle_produtos
```

### 4. Instalar Dependências

```bash
npm install
```

### 5. Iniciar o Servidor

```bash
# Modo normal
npm start

# Modo desenvolvimento (com auto-reload)
npm run dev
```

---

## 📡 Endpoints da API

### Base URL
```
http://localhost:3000
```

### Produtos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/produtos` | Listar todos os produtos |
| GET | `/api/produtos/:id` | Buscar produto por ID |
| GET | `/api/produtos/buscar` | Buscar com filtros |
| GET | `/api/produtos/estatisticas` | Obter estatísticas |
| POST | `/api/produtos` | Criar novo produto |
| PUT | `/api/produtos/:id` | Atualizar produto (completo) |
| PATCH | `/api/produtos/:id` | Atualizar produto (parcial) |
| DELETE | `/api/produtos/:id` | Deletar produto |

Para exemplos detalhados de uso, consulte **[GUIA_POSTMAN.md](./GUIA_POSTMAN.md)**

---

## 📊 Estrutura do Banco de Dados

### Tabela: `produtos`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | INT | Chave primária (auto increment) |
| cliente | VARCHAR(255) | Nome do cliente |
| telefone | VARCHAR(20) | Telefone do cliente |
| produto | VARCHAR(255) | Nome do produto |
| defeito | TEXT | Descrição do defeito |
| valor | DECIMAL(10,2) | Valor do serviço |
| entrada | DATE | Data de entrada |
| entrega | DATE | Data prevista de entrega |
| status | VARCHAR(50) | Status do serviço |
| prioridade | VARCHAR(50) | Prioridade |
| observacoes | TEXT | Observações adicionais |
| criado_em | TIMESTAMP | Data de criação |
| atualizado_em | TIMESTAMP | Data da última atualização |

---

## 🔍 Exemplos de Uso

### Criar um Produto

```bash
POST http://localhost:3000/api/produtos
Content-Type: application/json

{
  "cliente": "João Silva",
  "telefone": "(11) 98765-4321",
  "produto": "iPhone 13",
  "defeito": "Tela quebrada",
  "valor": 450.00,
  "entrada": "2024-10-14",
  "entrega": "2024-10-21",
  "status": "Pendente",
  "prioridade": "Alta"
}
```

### Listar Todos os Produtos

```bash
GET http://localhost:3000/api/produtos
```

### Buscar com Filtros

```bash
GET http://localhost:3000/api/produtos/buscar?status=Pendente&prioridade=Alta
```

### Atualizar Parcialmente

```bash
PATCH http://localhost:3000/api/produtos/1
Content-Type: application/json

{
  "status": "Concluído"
}
```

---

## 🧪 Testar a API

### Opção 1: Postman
Siga o guia completo em **[GUIA_POSTMAN.md](./GUIA_POSTMAN.md)**

### Opção 2: cURL

```bash
# Listar produtos
curl http://localhost:3000/api/produtos

# Criar produto
curl -X POST http://localhost:3000/api/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Maria Santos",
    "telefone": "(11) 99999-8888",
    "produto": "Samsung S23",
    "defeito": "Bateria viciada",
    "valor": 280.00,
    "entrada": "2024-10-14",
    "entrega": "2024-10-21",
    "status": "Pendente",
    "prioridade": "Normal"
  }'
```

### Opção 3: Navegador
```
http://localhost:3000/
http://localhost:3000/api/produtos
http://localhost:3000/api/produtos/estatisticas
```

---

## 🔧 Scripts Disponíveis

```bash
# Iniciar servidor
npm start

# Iniciar com nodemon (dev)
npm run dev

# Testar API (script de teste)
npm test
```

---

## 🛠️ Comandos Úteis do MySQL

```bash
# Acessar MySQL
mysql -u root -p

# Ver bancos de dados
SHOW DATABASES;

# Usar banco
USE controle_produtos;

# Ver tabelas
SHOW TABLES;

# Ver estrutura da tabela
DESCRIBE produtos;

# Ver dados
SELECT * FROM produtos;

# Backup
mysqldump -u root -p controle_produtos > backup.sql

# Restaurar
mysql -u root -p controle_produtos < backup.sql
```

---

## 📝 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Servidor
PORT=3000
NODE_ENV=development

# MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=controle_produtos

# CORS
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

---

## 🔒 Segurança

- ✅ Validação de dados de entrada
- ✅ Prepared statements (proteção contra SQL Injection)
- ✅ CORS configurado
- ✅ Variáveis de ambiente para credenciais
- ✅ `.env` no `.gitignore`

---

## 🐛 Solução de Problemas

### Erro: "ER_ACCESS_DENIED_ERROR"
- Verifique usuário e senha no `.env`
- Teste a conexão: `mysql -u root -p`

### Erro: "ECONNREFUSED"
- MySQL não está rodando
- Mac: `brew services start mysql`
- Linux: `sudo systemctl start mysql`

### Erro: "ER_BAD_DB_ERROR"
- Banco não foi criado
- Execute: `mysql -u root -p < setup-database.sql`

Mais soluções em **[INSTALACAO_MYSQL.md](./INSTALACAO_MYSQL.md)**

---

## 📚 Recursos Adicionais

- [Documentação MySQL](https://dev.mysql.com/doc/)
- [Documentação Node.js](https://nodejs.org/docs/)
- [Documentação Express](https://expressjs.com/)
- [Documentação mysql2](https://github.com/sidorares/node-mysql2)

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

---

## 📄 Licença

MIT

---

## 👨‍💻 Autor

API de Controle de Produtos - RepairPro

---

## 🎯 Próximos Passos

- [ ] Adicionar autenticação JWT
- [ ] Implementar paginação
- [ ] Adicionar upload de imagens
- [ ] Criar dashboard web
- [ ] Adicionar notificações por email
- [ ] Implementar relatórios em PDF

---

**Desenvolvido com ❤️ usando Node.js e MySQL**
