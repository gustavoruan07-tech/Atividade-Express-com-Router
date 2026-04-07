const express = require("express");
const router = express.Router();

router.use((req, res, next) => {
  console.log("Middleware do Router USERS");
  next();
});

router.get("/", (req, res) => {
  res.send("<h1>Página USERS</h1>");
});

router.get("/signin", (req, res) => {
  res.send("<h1>Página SIGNIN</h1>");
});

router.get("/signup", (req, res) => {
  res.send("<h1>Página SIGNUP</h1>");
});

router.get("/:userid", (req, res) => {
  const userid = req.params.userid;

  if (!userid) {
    return res.redirect("/users/signup");
  }

  res.send(`<h1>Bem-vindo, usuário ${userid}</h1>`);
});

module.exports = router;
