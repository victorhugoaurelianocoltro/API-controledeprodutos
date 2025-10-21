const db = require('../database');

// Listar todos os produtos
const listarProdutos = (req, res) => {
    const { status } = req.query;
    
    let query = 'SELECT * FROM produtos';
    const params = [];
    
    // Aplicar filtros baseados no parâmetro status
    if (status) {
        switch (status.toLowerCase()) {
            case 'urgente':
                // Filtrar produtos com prioridade Alta
                query += ' WHERE prioridade = ?';
                params.push('Alta');
                break;
                
            case 'reparo':
            case 'em-reparo':
                // Filtrar produtos com status "Em andamento" ou "Aguardando peça"
                query += ' WHERE status IN (?, ?)';
                params.push('Em andamento', 'Aguardando peça');
                break;
                
            case 'concluido-hoje':
                // Filtrar produtos concluídos hoje
                query += ' WHERE status = ? AND DATE(atualizado_em) = CURDATE()';
                params.push('Concluído');
                break;
                
            case 'pendente':
                // Filtrar produtos pendentes
                query += ' WHERE status = ?';
                params.push('Pendente');
                break;
                
            case 'concluido':
                // Filtrar todos os produtos concluídos
                query += ' WHERE status = ?';
                params.push('Concluído');
                break;
                
            default:
                // Se o filtro não for reconhecido, retornar erro
                return res.status(400).json({
                    sucesso: false,
                    erro: 'Filtro inválido',
                    filtrosDisponiveis: ['urgente', 'reparo', 'concluido-hoje', 'pendente', 'concluido']
                });
        }
    }
    
    query += ' ORDER BY criado_em DESC';
    
    db.query(query, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao buscar produtos',
                detalhes: err.message 
            });
        }
        
        res.json({
            sucesso: true,
            total: rows.length,
            filtroAplicado: status || 'nenhum',
            dados: rows
        });
    });
};

// Buscar produto por ID
const buscarProdutoPorId = (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM produtos WHERE id = ?';
    
    db.query(query, [id], (err, rows) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao buscar produto',
                detalhes: err.message 
            });
        }
        
        if (!rows || rows.length === 0) {
            return res.status(404).json({ 
                sucesso: false, 
                erro: 'Produto não encontrado' 
            });
        }
        
        res.json({
            sucesso: true,
            dados: rows[0]
        });
    });
};

// Criar novo produto
const criarProduto = (req, res) => {
    const { cliente, telefone, produto, defeito, valor, entrada, entrega, status, prioridade, observacoes } = req.body;
    
    // Validação básica - APENAS campos obrigatórios
    if (!cliente || !telefone || !produto || !defeito || !entrada) {
        return res.status(400).json({ 
            sucesso: false, 
            erro: 'Campos obrigatórios: cliente, telefone, produto, defeito, entrada' 
        });
    }
    
    const query = `
        INSERT INTO produtos (cliente, telefone, produto, defeito, valor, entrada, entrega, status, prioridade, observacoes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
        cliente,
        telefone,
        produto,
        defeito,
        valor || 0,
        entrada,
        entrega || null,
        status || 'Em Reparo',
        prioridade || 'Normal',
        observacoes || ''
    ];
    
    db.query(query, params, (err, result) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao criar produto',
                detalhes: err.message 
            });
        }
        
        // Buscar o produto recém-criado
        db.query('SELECT * FROM produtos WHERE id = ?', [result.insertId], (err, rows) => {
            if (err) {
                return res.status(500).json({ 
                    sucesso: false, 
                    erro: 'Produto criado mas erro ao buscar dados',
                    detalhes: err.message 
                });
            }
            
            res.status(201).json({
                sucesso: true,
                mensagem: 'Produto criado com sucesso',
                dados: rows[0]
            });
        });
    });
};

// Atualizar produto
const atualizarProduto = (req, res) => {
    const { id } = req.params;
    const { cliente, telefone, produto, defeito, valor, entrada, entrega, status, prioridade, observacoes } = req.body;
    
    // Verificar se o produto existe
    db.query('SELECT * FROM produtos WHERE id = ?', [id], (err, rows) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao buscar produto',
                detalhes: err.message 
            });
        }
        
        if (!rows || rows.length === 0) {
            return res.status(404).json({ 
                sucesso: false, 
                erro: 'Produto não encontrado' 
            });
        }
        
        // Preparar campos para atualização (apenas os fornecidos)
        const camposAtualizacao = [];
        const valores = [];
        
        if (cliente !== undefined) {
            camposAtualizacao.push('cliente = ?');
            valores.push(cliente);
        }
        if (telefone !== undefined) {
            camposAtualizacao.push('telefone = ?');
            valores.push(telefone);
        }
        if (produto !== undefined) {
            camposAtualizacao.push('produto = ?');
            valores.push(produto);
        }
        if (defeito !== undefined) {
            camposAtualizacao.push('defeito = ?');
            valores.push(defeito);
        }
        if (valor !== undefined) {
            camposAtualizacao.push('valor = ?');
            valores.push(valor);
        }
        if (entrada !== undefined) {
            camposAtualizacao.push('entrada = ?');
            valores.push(entrada);
        }
        if (entrega !== undefined) {
            camposAtualizacao.push('entrega = ?');
            valores.push(entrega);
        }
        if (status !== undefined) {
            camposAtualizacao.push('status = ?');
            valores.push(status);
        }
        if (prioridade !== undefined) {
            camposAtualizacao.push('prioridade = ?');
            valores.push(prioridade);
        }
        if (observacoes !== undefined) {
            camposAtualizacao.push('observacoes = ?');
            valores.push(observacoes);
        }
        
        // Adicionar timestamp de atualização
        camposAtualizacao.push('atualizado_em = CURRENT_TIMESTAMP');
        
        if (camposAtualizacao.length === 1) {
            return res.status(400).json({ 
                sucesso: false, 
                erro: 'Nenhum campo para atualizar' 
            });
        }
        
        valores.push(id);
        const query = `UPDATE produtos SET ${camposAtualizacao.join(', ')} WHERE id = ?`;
        
        db.query(query, valores, (err, result) => {
            if (err) {
                return res.status(500).json({ 
                    sucesso: false, 
                    erro: 'Erro ao atualizar produto',
                    detalhes: err.message 
                });
            }
            
            // Buscar o produto atualizado
            db.query('SELECT * FROM produtos WHERE id = ?', [id], (err, rows) => {
                if (err) {
                    return res.status(500).json({ 
                        sucesso: false, 
                        erro: 'Produto atualizado mas erro ao buscar dados',
                        detalhes: err.message 
                    });
                }
                
                res.json({
                    sucesso: true,
                    mensagem: 'Produto atualizado com sucesso',
                    dados: rows[0]
                });
            });
        });
    });
};

// Deletar produto
const deletarProduto = (req, res) => {
    const { id } = req.params;
    
    // Verificar se o produto existe
    db.query('SELECT * FROM produtos WHERE id = ?', [id], (err, rows) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao buscar produto',
                detalhes: err.message 
            });
        }
        
        if (!rows || rows.length === 0) {
            return res.status(404).json({ 
                sucesso: false, 
                erro: 'Produto não encontrado' 
            });
        }
        
        const produtoDeletado = rows[0];
        const query = 'DELETE FROM produtos WHERE id = ?';
        
        db.query(query, [id], (err, result) => {
            if (err) {
                return res.status(500).json({ 
                    sucesso: false, 
                    erro: 'Erro ao deletar produto',
                    detalhes: err.message 
                });
            }
            
            res.json({
                sucesso: true,
                mensagem: 'Produto deletado com sucesso',
                dados: produtoDeletado
            });
        });
    });
};

// Buscar produtos por filtros
const buscarProdutosPorFiltros = (req, res) => {
    const { status, prioridade, cliente, produto } = req.query;
    
    let query = 'SELECT * FROM produtos WHERE 1=1';
    const params = [];
    
    if (status) {
        query += ' AND status = ?';
        params.push(status);
    }
    
    if (prioridade) {
        query += ' AND prioridade = ?';
        params.push(prioridade);
    }
    
    if (cliente) {
        query += ' AND cliente LIKE ?';
        params.push(`%${cliente}%`);
    }
    
    if (produto) {
        query += ' AND produto LIKE ?';
        params.push(`%${produto}%`);
    }
    
    query += ' ORDER BY criado_em DESC';
    
    db.query(query, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao buscar produtos',
                detalhes: err.message 
            });
        }
        
        res.json({
            sucesso: true,
            total: rows.length,
            filtros: { status, prioridade, cliente, produto },
            dados: rows
        });
    });
};

// Estatísticas
const obterEstatisticas = (req, res) => {
    const queries = {
        total: 'SELECT COUNT(*) as count FROM produtos',
        porStatus: 'SELECT status, COUNT(*) as count FROM produtos GROUP BY status',
        porPrioridade: 'SELECT prioridade, COUNT(*) as count FROM produtos GROUP BY prioridade',
        valorTotal: 'SELECT SUM(valor) as total FROM produtos',
        recentes: 'SELECT * FROM produtos ORDER BY criado_em DESC LIMIT 5'
    };
    
    const estatisticas = {};
    
    db.query(queries.total, (err, rows) => {
        if (err) {
            return res.status(500).json({ 
                sucesso: false, 
                erro: 'Erro ao buscar estatísticas',
                detalhes: err.message 
            });
        }
        estatisticas.total = rows[0].count;
        
        db.query(queries.porStatus, (err, rows) => {
            if (err) {
                return res.status(500).json({ 
                    sucesso: false, 
                    erro: 'Erro ao buscar estatísticas',
                    detalhes: err.message 
                });
            }
            estatisticas.porStatus = rows.reduce((acc, row) => {
                acc[row.status] = row.count;
                return acc;
            }, {});
            
            db.query(queries.porPrioridade, (err, rows) => {
                if (err) {
                    return res.status(500).json({ 
                        sucesso: false, 
                        erro: 'Erro ao buscar estatísticas',
                        detalhes: err.message 
                    });
                }
                estatisticas.porPrioridade = rows.reduce((acc, row) => {
                    acc[row.prioridade] = row.count;
                    return acc;
                }, {});
                
                db.query(queries.valorTotal, (err, rows) => {
                    if (err) {
                        return res.status(500).json({ 
                            sucesso: false, 
                            erro: 'Erro ao buscar estatísticas',
                            detalhes: err.message 
                        });
                    }
                    estatisticas.valorTotal = rows[0].total || 0;
                    
                    db.query(queries.recentes, (err, rows) => {
                        if (err) {
                            return res.status(500).json({ 
                                sucesso: false, 
                                erro: 'Erro ao buscar estatísticas',
                                detalhes: err.message 
                            });
                        }
                        estatisticas.recentes = rows;
                        
                        res.json({
                            sucesso: true,
                            dados: estatisticas
                        });
                    });
                });
            });
        });
    });
};

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    criarProduto,
    atualizarProduto,
    deletarProduto,
    buscarProdutosPorFiltros,
    obterEstatisticas
};
