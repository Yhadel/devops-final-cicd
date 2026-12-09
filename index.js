const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).json({ mensaje: "Hola Mundo desde DevOps CI/CD" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor activo en puerto ${PORT}`);
  });
}

module.exports = app;