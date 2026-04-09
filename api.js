const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "sistema",
});

// salvar usuário
app.post("/usuario", (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.json({ ok: false, msg: "Preencha tudo" });
  }

  db.query(
    "INSERT INTO usuarios (nome, email) VALUES (?, ?)",
    [nome, email],
    (err) => {
      if (err) {
        console.log(err);
        return res.json({ ok: false, msg: "Erro no banco" });
      }

      res.json({ ok: true, msg: "Usuário salvo" });
    },
  );
});

// listar usuários
app.get("/usuario", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, result) => {
    if (err) {
      console.log(err);
      return res.json({ ok: false });
    }

    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando http://localhost:3000");
});
