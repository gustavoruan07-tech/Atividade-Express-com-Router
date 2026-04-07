const express = require("express");
const app = express();

const PORT = 3000;

const usersRouter = require("./routes/users");

app.use(express.json());

app.use((req, res, next) => {
  console.log(`Acessou: ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("<h1>Página HOME</h1>");
});

app.get("/about", (req, res) => {
  res.send("<h1>Página ABOUT</h1>");
});

app.post("/data", (req, res) => {
  res.send("<h1>Página DATA (POST)</h1>");
});

app.use("/users", usersRouter);

app.use((req, res) => {
  res.status(404).send(`
    <h1>Erro 404</h1>
    <a href="/">Voltar</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
