-- Script de configuração do banco de dados MySQL
-- Execute este script antes de iniciar a API

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS controle_produtos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar o banco de dados
USE controle_produtos;

-- Criar tabela de produtos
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
    prioridade VARCHAR(50) DEFAULT 'Normal',
    observacoes TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_prioridade (prioridade),
    INDEX idx_cliente (cliente),
    INDEX idx_criado_em (criado_em)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Inserir dados de exemplo (opcional)
INSERT INTO produtos (cliente, telefone, produto, defeito, valor, entrada, entrega, status, prioridade, observacoes) VALUES
('João Silva', '(11) 98765-4321', 'iPhone 13 Pro', 'Tela quebrada', 450.00, '2024-10-10', '2024-10-17', 'Em andamento', 'Alta', 'Cliente solicitou urgência'),
('Maria Santos', '(11) 91234-5678', 'Samsung Galaxy S21', 'Bateria não carrega', 280.00, '2024-10-11', '2024-10-18', 'Pendente', 'Normal', 'Verificar conector de carga'),
('Carlos Oliveira', '(11) 99876-5432', 'Notebook Dell Inspiron', 'Não liga', 350.00, '2024-10-12', '2024-10-19', 'Aguardando peça', 'Alta', 'Aguardando chegada da placa-mãe'),
('Ana Costa', '(11) 93456-7890', 'iPad Air', 'Touch screen não responde', 520.00, '2024-10-08', '2024-10-15', 'Concluído', 'Normal', 'Peça substituída com sucesso');

SELECT 'Banco de dados configurado com sucesso!' AS Mensagem;
