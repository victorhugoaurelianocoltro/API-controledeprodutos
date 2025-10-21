const mysql = require('mysql2');
require('dotenv').config();

// Criar conexão com o banco de dados MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'controle_produtos'
});

// Conectar ao banco de dados
db.connect((err) => {
    if (err) {
        console.error('❌ Erro ao conectar ao banco de dados MySQL:', err.message);
        console.error('💡 Certifique-se de que o MySQL está rodando e o banco de dados foi criado.');
        process.exit(1);
    } else {
        console.log('✅ Conectado ao banco de dados MySQL');
        console.log('📁 Database:', process.env.DB_NAME || 'controle_produtos');
    }
});

// Criar tabela de produtos se não existir
const initDatabase = () => {
    const createTableQuery = `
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
            atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `;

    db.query(createTableQuery, (err) => {
        if (err) {
            console.error('❌ Erro ao criar tabela:', err.message);
        } else {
            console.log('✅ Tabela de produtos inicializada');
            // Inserir dados de exemplo se a tabela estiver vazia
            inserirDadosExemplo();
        }
    });
};

// Inserir dados de exemplo
const inserirDadosExemplo = () => {
    db.query('SELECT COUNT(*) as count FROM produtos', (err, rows) => {
        if (err) {
            console.error('❌ Erro ao verificar dados:', err.message);
            return;
        }

        if (rows[0].count === 0) {
            const produtosExemplo = [
                {
                    cliente: 'João Silva',
                    telefone: '(11) 98765-4321',
                    produto: 'iPhone 13 Pro',
                    defeito: 'Tela quebrada',
                    valor: 450.00,
                    entrada: '2024-10-10',
                    entrega: '2024-10-17',
                    status: 'Em andamento',
                    prioridade: 'Alta',
                    observacoes: 'Cliente solicitou urgência'
                },
                {
                    cliente: 'Maria Santos',
                    telefone: '(11) 91234-5678',
                    produto: 'Samsung Galaxy S21',
                    defeito: 'Bateria não carrega',
                    valor: 280.00,
                    entrada: '2024-10-11',
                    entrega: '2024-10-18',
                    status: 'Pendente',
                    prioridade: 'Normal',
                    observacoes: 'Verificar conector de carga'
                },
                {
                    cliente: 'Carlos Oliveira',
                    telefone: '(11) 99876-5432',
                    produto: 'Notebook Dell Inspiron',
                    defeito: 'Não liga',
                    valor: 350.00,
                    entrada: '2024-10-12',
                    entrega: '2024-10-19',
                    status: 'Aguardando peça',
                    prioridade: 'Alta',
                    observacoes: 'Aguardando chegada da placa-mãe'
                },
                {
                    cliente: 'Ana Costa',
                    telefone: '(11) 93456-7890',
                    produto: 'iPad Air',
                    defeito: 'Touch screen não responde',
                    valor: 520.00,
                    entrada: '2024-10-08',
                    entrega: '2024-10-15',
                    status: 'Concluído',
                    prioridade: 'Normal',
                    observacoes: 'Peça substituída com sucesso'
                }
            ];

            const insertQuery = `
                INSERT INTO produtos (cliente, telefone, produto, defeito, valor, entrada, entrega, status, prioridade, observacoes)
                VALUES ?
            `;

            const values = produtosExemplo.map(produto => [
                produto.cliente,
                produto.telefone,
                produto.produto,
                produto.defeito,
                produto.valor,
                produto.entrada,
                produto.entrega,
                produto.status,
                produto.prioridade,
                produto.observacoes
            ]);

            db.query(insertQuery, [values], (err, results) => {
                if (err) {
                    console.error('❌ Erro ao inserir produtos de exemplo:', err.message);
                } else {
                    console.log(`✅ ${results.affectedRows} produtos de exemplo inseridos`);
                }
            });
        }
    });
};

// Inicializar o banco de dados
initDatabase();

module.exports = db;
