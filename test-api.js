// Script de teste da API
// Execute com: node test-api.js

const PORT = process.env.PORT || 3000;
const BASE_URL = `http://localhost:${PORT}`;

console.log('🧪 Iniciando testes da API...\n');
console.log(`📍 URL Base: ${BASE_URL}\n`);

// Testes de exemplo com fetch
console.log('═══════════════════════════════════════════════════════');
console.log('📋 EXEMPLOS DE REQUISIÇÕES PARA A API');
console.log('═══════════════════════════════════════════════════════\n');

console.log('1️⃣  LISTAR TODOS OS PRODUTOS:');
console.log('   curl -X GET http://localhost:3000/api/produtos\n');

console.log('2️⃣  BUSCAR PRODUTO POR ID:');
console.log('   curl -X GET http://localhost:3000/api/produtos/1\n');

console.log('3️⃣  CRIAR NOVO PRODUTO:');
console.log(`   curl -X POST http://localhost:3000/api/produtos \\
   -H "Content-Type: application/json" \\
   -d '{
     "cliente": "Pedro Santos",
     "telefone": "(11) 99999-8888",
     "produto": "MacBook Pro",
     "defeito": "Teclado com defeito",
     "valor": 800.00,
     "entrada": "2024-10-14",
     "entrega": "2024-10-21",
     "status": "Pendente",
     "prioridade": "Alta",
     "observacoes": "Substituir teclado completo"
   }'\n`);

console.log('4️⃣  ATUALIZAR PRODUTO:');
console.log(`   curl -X PUT http://localhost:3000/api/produtos/1 \\
   -H "Content-Type: application/json" \\
   -d '{
     "status": "Concluído",
     "observacoes": "Serviço finalizado com sucesso"
   }'\n`);

console.log('5️⃣  DELETAR PRODUTO:');
console.log('   curl -X DELETE http://localhost:3000/api/produtos/1\n');

console.log('6️⃣  BUSCAR COM FILTROS:');
console.log('   curl -X GET "http://localhost:3000/api/produtos/buscar?status=Pendente&prioridade=Alta"\n');

console.log('7️⃣  OBTER ESTATÍSTICAS:');
console.log('   curl -X GET http://localhost:3000/api/produtos/estatisticas\n');

console.log('═══════════════════════════════════════════════════════');
console.log('📱 EXEMPLO DE USO NO JAVASCRIPT (FRONT-END)');
console.log('═══════════════════════════════════════════════════════\n');

console.log(`// Listar todos os produtos
async function listarProdutos() {
  const response = await fetch('http://localhost:3000/api/produtos');
  const data = await response.json();
  console.log(data);
  return data.dados;
}

// Criar novo produto
async function criarProduto(produto) {
  const response = await fetch('http://localhost:3000/api/produtos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(produto)
  });
  const data = await response.json();
  return data;
}

// Atualizar produto
async function atualizarProduto(id, dados) {
  const response = await fetch(\`http://localhost:3000/api/produtos/\${id}\`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  });
  const data = await response.json();
  return data;
}

// Deletar produto
async function deletarProduto(id) {
  const response = await fetch(\`http://localhost:3000/api/produtos/\${id}\`, {
    method: 'DELETE'
  });
  const data = await response.json();
  return data;
}

// Exemplo de uso:
listarProdutos().then(produtos => {
  console.log('Produtos:', produtos);
});
`);

console.log('\n═══════════════════════════════════════════════════════');
console.log('✅ Teste concluído! Use os exemplos acima para testar a API.');
console.log('═══════════════════════════════════════════════════════\n');
