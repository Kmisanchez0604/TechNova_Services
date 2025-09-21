const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config(); // 👈 carga las variables de .env

const app = express();
app.use(cors());
app.use(express.json());

// Conexión con Railway usando la variable de entorno
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Endpoint de prueba
app.get("/catalogo", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM catalogo");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error en el servidor");
  }
});

// Usa el puerto del .env o 3000 por defecto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
