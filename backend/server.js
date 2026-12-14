// MURAL EDUCA - BACKEND
// 2 APIs RESTful: /api/recados e /api/alunos
// CRUD completo: Criar, Ler, Editar, Apagar
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// --- BANCO DE DADOS simples em arquivo JSON ---
const DB_FILE = path.join(__dirname, 'db.json');
function lerBanco(){
  if(!fs.existsSync(DB_FILE)) return { recados: [], alunos: [] };
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}
function salvarBanco(dados){
  fs.writeFileSync(DB_FILE, JSON.stringify(dados, null, 2));
}

// ============ API 1: RECADOS ============
// LISTAR todos - GET
app.get('/api/recados', (req, res) => {
  res.json(lerBanco().recados);
});
// BUSCAR um - GET por id
app.get('/api/recados/:id', (req, res) => {
  let rec = lerBanco().recados.find(r => r.id == req.params.id);
  if(!rec) return res.status(404).json({ erro: 'Recado não encontrado' });
  res.json(rec);
});
// CRIAR - POST
app.post('/api/recados', (req, res) => {
  let banco = lerBanco();
  let novo = { id: Date.now(), nome: req.body.nome, turma: req.body.turma, mensagem: req.body.mensagem, data: new Date().toLocaleString('pt-BR') };
  banco.recados.push(novo);
  salvarBanco(banco);
  res.status(201).json(novo);
});
// ATUALIZAR - PUT
app.put('/api/recados/:id', (req, res) => {
  let banco = lerBanco();
  let i = banco.recados.findIndex(r => r.id == req.params.id);
  if(i < 0) return res.status(404).json({ erro: 'Recado não encontrado' });
  banco.recados[i] = { ...banco.recados[i], ...req.body };
  salvarBanco(banco);
  res.json(banco.recados[i]);
});
// APAGAR - DELETE
app.delete('/api/recados/:id', (req, res) => {
  let banco = lerBanco();
  banco.recados = banco.recados.filter(r => r.id != req.params.id);
  salvarBanco(banco);
  res.json({ mensagem: 'Recado apagado' });
});

// ============ API 2: ALUNOS ============
app.get('/api/alunos', (req, res) => {
  res.json(lerBanco().alunos);
});
app.get('/api/alunos/:id', (req, res) => {
  let a = lerBanco().alunos.find(x => x.id == req.params.id);
  if(!a) return res.status(404).json({ erro: 'Aluno não encontrado' });
  res.json(a);
});
app.post('/api/alunos', (req, res) => {
  let banco = lerBanco();
  let novo = { id: Date.now(), nome: req.body.nome, email: req.body.email, turma: req.body.turma, turno: req.body.turno };
  banco.alunos.push(novo);
  salvarBanco(banco);
  res.status(201).json(novo);
});
app.put('/api/alunos/:id', (req, res) => {
  let banco = lerBanco();
  let i = banco.alunos.findIndex(x => x.id == req.params.id);
  if(i < 0) return res.status(404).json({ erro: 'Aluno não encontrado' });
  banco.alunos[i] = { ...banco.alunos[i], ...req.body };
  salvarBanco(banco);
  res.json(banco.alunos[i]);
});
app.delete('/api/alunos/:id', (req, res) => {
  let banco = lerBanco();
  banco.alunos = banco.alunos.filter(x => x.id != req.params.id);
  salvarBanco(banco);
  res.json({ mensagem: 'Aluno apagado' });
});

app.listen(PORT, () => console.log('Mural Educa rodando em http://localhost:' + PORT));
