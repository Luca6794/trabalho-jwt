require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const connection = require ('./models/db');
const util = require('util');
const query = util.promisify(connection.query).bind(connection);

const logarController = require('./controllers/logar');
const deslogarController = require('./controllers/deslogar');
const verificaAutenticacao = require('./controllers/verificarAutenticacao');


const app = express();

app.use(express.static(path.join(__dirname, 'src')));
app.use(express.json());
app.use(cookieParser());

app.post('/api/criar-usuario', async (req, res) => {
  const { username, password } = req.body;
  try{
    await query( 'INSERT INTO credenciais (usuario, senha) VALUES (?, ?)', [
      username,
      await bcrypt.hash(password, 10)
    ])

  }catch(err){
    res.status(500).json({ error: "Erro ao criar usuario" });
  }
});

app.post('/api/logout', deslogarController);

app.get('/api/verifica', verificaAutenticacao, (req, res) => {
  res.json({ message: 'Acesso permitido à rota protegida', user: req.user });
});

app.listen(8080, () => {
  console.log(`Servidor rodando em http://localhost:8080`);
});
