const express = require('express');
const cors = require('cors');
const controller = require('./controller/funcionarioController');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Rotas
app.get('/funcionarios', controller.getFuncionarios);
app.post('/funcionarios', controller.postFuncionario);

const PORT = process.env.PORT || 3071;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));