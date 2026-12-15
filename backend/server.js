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
  if(!fs.existsSync(DB_FILE)) return { recados:[], alunos:[] };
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
  if(!rec) return res.status(404).json({ erro:'Recado nao encontrado' });
  res.json(rec);
});
// CRIAR - POST
app.post('/api/recados', (req, res) => {
  let banco = lerBanco();
  let novo = { id: Date.now(), ...req.body };
  banco.recados.push(novo);
  salvarBanco(banco);
  res.json(novo);
});
// EDITAR - PUT
app.put('/api/recados/:id', (req, res) => {
  let banco = lerBanco();
  let i = banco.recados.findIndex(r => r.id == req.params.id);
  if(i === -1) return res.status(404).json({ erro:'Recado nao encontrado' });
  banco.recados[i] = { ...banco.recados[i], ...req.body };
  salvarBanco(banco);
  res.json(banco.recados[i]);
});
// APAGAR - DELETE
app.delete('/api/recados/:id', (req, res) => {
  let banco = lerBanco();
  banco.recados = banco.recados.filter(r => r.id != req.params.id);
  salvarBanco(banco);
  res.json({ ok:true });
});

// ============ API 2: ALUNOS ============
app.get('/api/alunos', (req, res) => {
  res.json(lerBanco().alunos);
});
app.get('/api/alunos/:id', (req, res) => {
  let aluno = lerBanco().alunos.find(a => a.id == req.params.id);
  if(!aluno) return res.status(404).json({ erro:'Aluno nao encontrado' });
  res.json(aluno);
});
app.post('/api/alunos', (req, res) => {
  let banco = lerBanco();
  let novo = { id: Date.now(), ...req.body };
  banco.alunos.push(novo);
  salvarBanco(banco);
  res.json(novo);
});
app.put('/api/alunos/:id', (req, res) => {
  let banco = lerBanco();
  let i = banco.alunos.findIndex(a => a.id == req.params.id);
  if(i === -1) return res.status(404).json({ erro:'Aluno nao encontrado' });
  banco.alunos[i] = { ...banco.alunos[i], ...req.body };
  salvarBanco(banco);
  res.json(banco.alunos[i]);
});
app.delete('/api/alunos/:id', (req, res) => {
  let banco = lerBanco();
  banco.alunos = banco.alunos.filter(a => a.id != req.params.id);
  salvarBanco(banco);
  res.json({ ok:true });
});

app.listen(PORT, () => console.log('Servidor rodando em http://localhost:' + PORT));
