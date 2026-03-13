const express = require('express');
const app = express();
const controller = require('./controller/controller');

// Permite que o servidor entenda JSON [cite: 4]
app.use(express.json());

// Usa as rotas definidas no controller [cite: 47, 52]
app.use('/', controller);

const PORT = 3027;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});