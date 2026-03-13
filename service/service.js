const funcionarios = require('../repository/bd.json');

const service = {
    listar: () => {
        return funcionarios;
    },

    inserir: (dados) => {
        const novo = { id: funcionarios.length + 1, ...dados };
        funcionarios.push(novo);
        return novo;
    },

    atualizar: (id, dados) => {
        const index = funcionarios.findIndex(f => f.id === parseInt(id));
        if (index !== -1) {
            funcionarios[index] = { ...funcionarios[index], ...dados };
            return funcionarios[index];
        }
        return null;
    },

    excluir: (id) => {
        const index = funcionarios.findIndex(f => f.id === parseInt(id));
        if (index !== -1) {
            return funcionarios.splice(index, 1);
        }
        return null;
    }
};

module.exports = service;