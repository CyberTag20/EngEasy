const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const db = new sqlite3.Database("database.sqlite");

app.use(cors());
app.use(bodyParser.json());
app.use('/site', express.static(path.join(__dirname, '..', '..')));

// Criação da tabela
db.run(`
  CREATE TABLE IF NOT EXISTS custos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    servico TEXT,
    area REAL,
    total REAL
  )
`);

// Salvar custo
app.post("/api/custos", (req, res) => {
  const { servico, area, total } = req.body;
  db.run(
    `INSERT INTO custos (servico, area, total) VALUES (?, ?, ?)`,
    [servico, area, total],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.send({ id: this.lastID });
    }
  );
});

// Obter custos
app.get("/api/custos", (req, res) => {
  db.all("SELECT * FROM custos", [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.send(rows);
  });
});

app.get('/', (req, res) => {
  res.redirect('/site/engenharia-site/home.html');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
