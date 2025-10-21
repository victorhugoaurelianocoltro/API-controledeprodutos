const express = require('express');
const router = express.Router();
const produtosController = require('../controllers/produtosController');

// Rotas de produtos

// GET /api/produtos - Listar todos os produtos
router.get('/', produtosController.listarProdutos);

// GET /api/produtos/buscar - Buscar produtos por filtros
router.get('/buscar', produtosController.buscarProdutosPorFiltros);

// GET /api/produtos/estatisticas - Obter estatísticas
router.get('/estatisticas', produtosController.obterEstatisticas);

// GET /api/produtos/:id - Buscar produto por ID
router.get('/:id', produtosController.buscarProdutoPorId);

// POST /api/produtos - Criar novo produto
router.post('/', produtosController.criarProduto);

// PUT /api/produtos/:id - Atualizar produto
router.put('/:id', produtosController.atualizarProduto);

// PATCH /api/produtos/:id - Atualizar parcialmente produto
router.patch('/:id', produtosController.atualizarProduto);

// DELETE /api/produtos/:id - Deletar produto
router.delete('/:id', produtosController.deletarProduto);

module.exports = router;
