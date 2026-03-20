const db = require('../server/db');

async function listar() {
    const [rows] = await db.query('SELECT * FROM funcionario2');
    return rows;
}

async function cadastrar(nome, cpf, funcao) {
    const sql = 'INSERT INTO funcionario2 (nome, cpf, funcao) VALUES (?, ?, ?)';
    const [result] = await db.query(sql, [nome, cpf, funcao]);
    return result;
}


async function buscarPorCpf(cpf) {
    const [rows] = await db.query('SELECT * FROM funcionario2 WHERE cpf = ?', [cpf]);
    return rows[0]; 
}


module.exports = { listar, cadastrar, buscarPorCpf };
