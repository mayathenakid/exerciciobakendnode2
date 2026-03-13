const express = require('express');
const router = express.Router();
const service = require('../service/service');

router.get('/funcionarios', (req, res) => {
    res.json(service.listar());
});

router.post('/funcionarios', (req, res) => {
    const novo = service.inserir(req.body);
    res.status(201).json(novo);
});

router.put('/funcionarios/:id', (req, res) => {
    const atualizado = service.atualizar(req.params.id, req.body);
    res.json(atualizado);
});

router.delete('/funcionarios/:id', (req, res) => {
    const excluido = service.excluir(req.params.id);
    res.json({ mensagem: "Removido com sucesso", item: excluido });
});

module.exports = router;