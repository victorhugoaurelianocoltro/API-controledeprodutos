const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const produtosRoutes = require('./routes/produtosRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar CORS
const corsOptions = {
    origin: function (origin, callback) {
        const allowedOrigins = process.env.ALLOWED_ORIGINS 
            ? process.env.ALLOWED_ORIGINS.split(',') 
            : ['http://localhost:5500', 'http://127.0.0.1:5500'];
        
        // Permitir requisições sem origin (como Postman, curl, etc)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
            callback(null, true);
        } else {
            callback(new Error('Não permitido pelo CORS'));
        }
    },
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// Rota raiz
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Controle de Produtos - RepairPro',
        versao: '1.0.0',
        status: 'online',
        documentacao: {
            endpoints: {
                listar: 'GET /api/produtos',
                buscarPorId: 'GET /api/produtos/:id',
                buscarComFiltros: 'GET /api/produtos/buscar?status=...&prioridade=...&cliente=...&produto=...',
                estatisticas: 'GET /api/produtos/estatisticas',
                criar: 'POST /api/produtos',
                atualizar: 'PUT /api/produtos/:id',
                atualizarParcial: 'PATCH /api/produtos/:id',
                deletar: 'DELETE /api/produtos/:id'
            },
            exemploCriar: {
                cliente: 'João Silva',
                telefone: '(11) 98765-4321',
                produto: 'iPhone 13 Pro',
                defeito: 'Tela quebrada',
                valor: 450.00,
                entrada: '2024-10-10',
                entrega: '2024-10-17',
                status: 'Pendente',
                prioridade: 'Normal',
                observacoes: 'Cliente solicitou urgência'
            }
        }
    });
});

// Status da API
app.get('/api/status', (req, res) => {
    res.json({
        status: 'online',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Rotas de produtos
app.use('/api/produtos', produtosRoutes);

// Tratamento de rotas não encontradas
app.use((req, res) => {
    res.status(404).json({
        sucesso: false,
        erro: 'Rota não encontrada',
        url: req.url,
        metodo: req.method
    });
});

// Tratamento de erros
app.use((err, req, res, next) => {
    console.error('Erro:', err.stack);
    res.status(500).json({
        sucesso: false,
        erro: 'Erro interno do servidor',
        mensagem: process.env.NODE_ENV === 'development' ? err.message : 'Erro ao processar requisição'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('\n╔════════════════════════════════════════════════╗');
    console.log('║   🚀 API de Controle de Produtos - RepairPro  ║');
    console.log('╚════════════════════════════════════════════════╝');
    console.log(`\n✅ Servidor rodando na porta ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📚 Documentação: http://localhost:${PORT}/`);
    console.log(`📊 Status: http://localhost:${PORT}/api/status`);
    console.log(`📦 Produtos: http://localhost:${PORT}/api/produtos`);
    console.log(`\n⏰ Iniciado em: ${new Date().toLocaleString('pt-BR')}`);
    console.log('\n💡 Pressione Ctrl+C para parar o servidor\n');
});

module.exports = app;
