// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const clienteControllers = require('../controllers/clienteControllers');


// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /clientes - Listar todos os clientes
router.get('/', clienteControllers.listarTodos);

// GET /clientes/nome/:nome- Buscar por nome
router.get('/nome/:nome', clienteControllers.buscarPornome);

// GET /clientes/:id - Buscar cliente específico por ID
router.get('/:id', clienteControllers.buscarPorId);

// POST /clientes - Criar novo cliente
router.post('/', clienteControllers.criar);

// PUT /clientes/:id - Atualizar cliente completo
router.put('/:id', clienteControllers.atualizar);

// DELETE /clientes/:id - Deletar cliente
router.delete('/:id', clienteControllers.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;