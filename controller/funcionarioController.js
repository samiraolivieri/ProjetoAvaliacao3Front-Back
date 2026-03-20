const repository = require('../repository/funcionarioRepository');

async function getFuncionarios(req, res) {
    try {
        const lista = await repository.listar();
        res.json(lista);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function postFuncionario(req, res) {
    const { nome, cpf, funcao } = req.body;
    if (!nome || !cpf || !funcao) {
        return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }
    try {
        await repository.cadastrar(nome, cpf, funcao);
        res.status(201).json({ message: "Funcionário cadastrado!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function postFuncionario(req, res) {
    const { nome, cpf, funcao } = req.body;

    
    if (!nome || !cpf || !funcao || nome.trim() === "" || cpf.trim() === "") {
        return res.status(400).json({ error: "Todos os campos são obrigatórios e não podem ser apenas espaços." });
    }

    try {
        
        const cpfExistente = await repository.buscarPorCpf(cpf);
        if (cpfExistente) {
            return res.status(400).json({ error: "Este CPF já está cadastrado no sistema." });
        }

        await repository.cadastrar(nome, cpf, funcao);
        res.status(201).json({ message: "Funcionário cadastrado com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
module.exports = { getFuncionarios, postFuncionario };