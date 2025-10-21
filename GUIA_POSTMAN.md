# 📖 Guia Completo - Testando sua API no Postman

## 🚀 Pré-requisitos

Antes de começar, certifique-se de que:

1. ✅ O **Postman** está instalado (baixe em: https://www.postman.com/downloads/)
2. ✅ Sua API está **rodando** (execute `npm start` ou `npm run dev` no terminal)
3. ✅ A API está rodando em: `http://localhost:3000`

---

## 📋 Índice de Endpoints

1. [Verificar Status da API](#1-verificar-status-da-api)
2. [Listar Todos os Produtos](#2-listar-todos-os-produtos)
3. [Criar um Novo Produto](#3-criar-um-novo-produto)
4. [Buscar Produto por ID](#4-buscar-produto-por-id)
5. [Buscar Produtos com Filtros](#5-buscar-produtos-com-filtros)
6. [Obter Estatísticas](#6-obter-estatísticas)
7. [Atualizar Produto Completo (PUT)](#7-atualizar-produto-completo-put)
8. [Atualizar Produto Parcialmente (PATCH)](#8-atualizar-produto-parcialmente-patch)
9. [Deletar um Produto](#9-deletar-um-produto)

---

## 1. Verificar Status da API

**📖 Método HTTP: GET** (Buscar/Ler dados - não modifica nada no servidor)

**Objetivo:** Verificar se a API está online e funcionando.

### Passo a Passo:

1. Abra o **Postman**
2. Clique em **"New"** → **"HTTP Request"**
3. Configure a requisição:
   - **Método:** `GET`
   - **URL:** `http://localhost:3000/`
4. Clique no botão **"Send"**

### ✅ Resposta Esperada:

```json
{
  "mensagem": "API de Controle de Produtos - RepairPro",
  "versao": "1.0.0",
  "status": "online",
  "documentacao": {
    "endpoints": { ... }
  }
}
```

---

## 2. Listar Todos os Produtos

**📖 Método HTTP: GET** (Buscar/Ler dados - apenas consulta, não modifica)

**Objetivo:** Obter a lista completa de todos os produtos cadastrados.

### Passo a Passo:

1. No Postman, crie uma nova requisição
2. Configure:
   - **Método:** `GET`
   - **URL:** `http://localhost:3000/api/produtos`
3. Clique em **"Send"**

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "quantidade": 2,
  "dados": [
    {
      "id": 1,
      "cliente": "João Silva",
      "telefone": "(11) 98765-4321",
      "produto": "iPhone 13 Pro",
      "defeito": "Tela quebrada",
      "valor": 450.00,
      "entrada": "2024-10-10",
      "entrega": "2024-10-17",
      "status": "Pendente",
      "prioridade": "Normal",
      "observacoes": "Cliente solicitou urgência"
    }
  ]
}
```

---

## 3. Criar um Novo Produto

**➕ Método HTTP: POST** (Criar/Publicar - adiciona um novo registro no banco de dados)

**Objetivo:** Cadastrar um novo produto/serviço no sistema.

### Passo a Passo:

1. Crie uma nova requisição no Postman
2. Configure:
   - **Método:** `POST`
   - **URL:** `http://localhost:3000/api/produtos`
3. Vá para a aba **"Body"**
4. Selecione **"raw"**
5. No dropdown à direita, selecione **"JSON"**
6. Cole o seguinte JSON:

```json
{
  "cliente": "Maria Santos",
  "telefone": "(11) 99999-8888",
  "produto": "Samsung Galaxy S23",
  "defeito": "Bateria viciada",
  "valor": 280.50,
  "entrada": "2024-10-14",
  "entrega": "2024-10-21",
  "status": "Pendente",
  "prioridade": "Alta",
  "observacoes": "Cliente pediu para ligar quando ficar pronto"
}
```

7. Clique em **"Send"**

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "mensagem": "Produto criado com sucesso",
  "dados": {
    "id": 3,
    "cliente": "Maria Santos",
    "telefone": "(11) 99999-8888",
    ...
  }
}
```

### 📝 Campos Obrigatórios:
- `cliente` (texto)
- `telefone` (texto)
- `produto` (texto)
- `defeito` (texto)
- `valor` (número)
- `entrada` (data no formato YYYY-MM-DD)
- `entrega` (data no formato YYYY-MM-DD)
- `status` (texto: "Pendente", "Em Andamento", "Concluído", "Cancelado")
- `prioridade` (texto: "Baixa", "Normal", "Alta", "Urgente")

### 📝 Campos Opcionais:
- `observacoes` (texto)

---

## 4. Buscar Produto por ID

**📖 Método HTTP: GET** (Buscar/Ler dados - consulta um registro específico)

**Objetivo:** Buscar as informações de um produto específico pelo ID.

### Passo a Passo:

1. Crie uma nova requisição
2. Configure:
   - **Método:** `GET`
   - **URL:** `http://localhost:3000/api/produtos/1` (substitua o `1` pelo ID desejado)
3. Clique em **"Send"**

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "dados": {
    "id": 1,
    "cliente": "João Silva",
    "telefone": "(11) 98765-4321",
    ...
  }
}
```

### ❌ Se o produto não existir:

```json
{
  "sucesso": false,
  "erro": "Produto não encontrado"
}
```

---

## 5. Buscar Produtos com Filtros

**📖 Método HTTP: GET** (Buscar/Ler dados - consulta com filtros específicos)

**Objetivo:** Filtrar produtos por status, prioridade, cliente ou produto.

### Passo a Passo:

1. Crie uma nova requisição
2. Configure:
   - **Método:** `GET`
   - **URL:** `http://localhost:3000/api/produtos/buscar`
3. Vá para a aba **"Params"**
4. Adicione os parâmetros desejados:

| Key         | Value            | Descrição                              |
|-------------|------------------|----------------------------------------|
| status      | Pendente         | Filtrar por status                     |
| prioridade  | Alta             | Filtrar por prioridade                 |
| cliente     | Maria            | Buscar por nome do cliente (parcial)   |
| produto     | iPhone           | Buscar por nome do produto (parcial)   |

5. Clique em **"Send"**

### 💡 Exemplos de URLs:

- Buscar produtos pendentes: `http://localhost:3000/api/produtos/buscar?status=Pendente`
- Buscar por cliente: `http://localhost:3000/api/produtos/buscar?cliente=Maria`
- Buscar produtos com alta prioridade: `http://localhost:3000/api/produtos/buscar?prioridade=Alta`
- Combinar filtros: `http://localhost:3000/api/produtos/buscar?status=Pendente&prioridade=Alta`

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "quantidade": 1,
  "filtros": {
    "status": "Pendente"
  },
  "dados": [ ... ]
}
```

---

## 6. Obter Estatísticas

**📖 Método HTTP: GET** (Buscar/Ler dados - consulta estatísticas/resumos)

**Objetivo:** Obter estatísticas gerais sobre os produtos.

### Passo a Passo:

1. Crie uma nova requisição
2. Configure:
   - **Método:** `GET`
   - **URL:** `http://localhost:3000/api/produtos/estatisticas`
3. Clique em **"Send"**

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "dados": {
    "total": 10,
    "porStatus": {
      "Pendente": 3,
      "Em Andamento": 4,
      "Concluído": 2,
      "Cancelado": 1
    },
    "porPrioridade": {
      "Baixa": 2,
      "Normal": 5,
      "Alta": 2,
      "Urgente": 1
    },
    "valorTotal": 3500.00
  }
}
```

---

## 7. Atualizar Produto Completo (PUT)

**✏️ Método HTTP: PUT** (Atualizar Completo - substitui TODOS os dados do registro)

**Objetivo:** Atualizar TODOS os dados de um produto existente.

### Passo a Passo:

1. Crie uma nova requisição
2. Configure:
   - **Método:** `PUT`
   - **URL:** `http://localhost:3000/api/produtos/1` (substitua o `1` pelo ID desejado)
3. Vá para a aba **"Body"**
4. Selecione **"raw"** e **"JSON"**
5. Cole o JSON completo com TODOS os campos:

```json
{
  "cliente": "João Silva",
  "telefone": "(11) 98765-4321",
  "produto": "iPhone 13 Pro",
  "defeito": "Tela quebrada e bateria",
  "valor": 550.00,
  "entrada": "2024-10-10",
  "entrega": "2024-10-17",
  "status": "Em Andamento",
  "prioridade": "Alta",
  "observacoes": "Cliente solicitou urgência - ATUALIZADO"
}
```

6. Clique em **"Send"**

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "mensagem": "Produto atualizado com sucesso",
  "dados": { ... }
}
```

---

## 8. Atualizar Produto Parcialmente (PATCH)

**📝 Método HTTP: PATCH** (Atualizar Parcial - modifica apenas os campos enviados)

**Objetivo:** Atualizar apenas ALGUNS campos de um produto (não precisa enviar todos).

### Passo a Passo:

1. Crie uma nova requisição
2. Configure:
   - **Método:** `PATCH`
   - **URL:** `http://localhost:3000/api/produtos/1` (substitua o `1` pelo ID desejado)
3. Vá para a aba **"Body"**
4. Selecione **"raw"** e **"JSON"**
5. Cole apenas os campos que deseja atualizar:

```json
{
  "status": "Concluído",
  "observacoes": "Trabalho concluído e entregue ao cliente"
}
```

6. Clique em **"Send"**

### 💡 Exemplos de Atualizações Parciais:

**Atualizar apenas o status:**
```json
{
  "status": "Em Andamento"
}
```

**Atualizar apenas o valor:**
```json
{
  "valor": 600.00
}
```

**Atualizar status e prioridade:**
```json
{
  "status": "Concluído",
  "prioridade": "Normal"
}
```

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "mensagem": "Produto atualizado com sucesso",
  "dados": { ... }
}
```

---

## 9. Deletar um Produto

**🗑️ Método HTTP: DELETE** (Deletar/Remover - apaga o registro do banco de dados)

**Objetivo:** Remover um produto do sistema.

### Passo a Passo:

1. Crie uma nova requisição
2. Configure:
   - **Método:** `DELETE`
   - **URL:** `http://localhost:3000/api/produtos/1` (substitua o `1` pelo ID do produto a deletar)
3. Clique em **"Send"**

### ✅ Resposta Esperada:

```json
{
  "sucesso": true,
  "mensagem": "Produto deletado com sucesso"
}
```

### ❌ Se o produto não existir:

```json
{
  "sucesso": false,
  "erro": "Produto não encontrado"
}
```

---

## 🎯 Resumo Rápido dos Métodos HTTP

| Método   | Endpoint                      | Descrição                           |
|----------|-------------------------------|-------------------------------------|
| GET      | `/`                           | Informações da API                  |
| GET      | `/api/status`                 | Status da API                       |
| GET      | `/api/produtos`               | Listar todos os produtos            |
| GET      | `/api/produtos/:id`           | Buscar produto por ID               |
| GET      | `/api/produtos/buscar`        | Buscar com filtros                  |
| GET      | `/api/produtos/estatisticas`  | Obter estatísticas                  |
| POST     | `/api/produtos`               | Criar novo produto                  |
| PUT      | `/api/produtos/:id`           | Atualizar produto (completo)        |
| PATCH    | `/api/produtos/:id`           | Atualizar produto (parcial)         |
| DELETE   | `/api/produtos/:id`           | Deletar produto                     |

---

## 💾 Salvando suas Requisições no Postman

Para não ter que recriar as requisições toda vez:

1. Clique em **"Save"** após criar cada requisição
2. Crie uma **Collection** chamada "API Controle de Produtos"
3. Salve todas as requisições dentro dessa Collection
4. Você pode organizar em pastas: "Produtos", "Consultas", etc.

---

## 🔧 Dicas Importantes

### ✅ Verificar se a API está rodando:
Antes de testar, certifique-se de que você executou no terminal:
```bash
npm start
```
ou
```bash
npm run dev
```

### ✅ Verificar a porta:
A API está configurada para rodar na porta **3000**. Se você mudou a porta no arquivo `.env`, use a porta correta nas URLs.

### ✅ Headers automáticos:
O Postman geralmente adiciona automaticamente o header `Content-Type: application/json` quando você seleciona "JSON" no Body. Mas se necessário, você pode adicionar manualmente na aba **"Headers"**.

### ✅ Formatação JSON:
Certifique-se de que o JSON está válido. O Postman mostra erros de sintaxe se houver problemas.

### ✅ Ordem de testes recomendada:
1. Verificar status (GET `/`)
2. Listar produtos (GET `/api/produtos`)
3. Criar produto (POST `/api/produtos`)
4. Buscar por ID (GET `/api/produtos/1`)
5. Atualizar produto (PUT ou PATCH)
6. Deletar produto (DELETE)

---

## 📞 Possíveis Erros e Soluções

| Erro | Causa Provável | Solução |
|------|----------------|---------|
| `Cannot GET /api/produtos` | API não está rodando | Execute `npm start` no terminal |
| `ECONNREFUSED` | Porta incorreta ou API offline | Verifique se a API está na porta 3000 |
| `400 Bad Request` | JSON inválido ou campos faltando | Verifique o formato do JSON e campos obrigatórios |
| `404 Not Found` | URL incorreta ou ID não existe | Verifique a URL e se o ID existe no banco |
| `500 Internal Server Error` | Erro no servidor | Verifique os logs no terminal onde a API está rodando |

---

## 🎉 Pronto!

Agora você tem um guia completo para testar todos os endpoints da sua API no Postman!

**Boa sorte com seus testes! 🚀**
