const express = require("express");
const path = require("path");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;

const db = new Database(path.join(__dirname, "database.sqlite"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS demandes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    telephone TEXT NOT NULL,
    email TEXT NOT NULL,
    ville TEXT NOT NULL,
    typeTravaux TEXT NOT NULL,
    budget TEXT,
    delai TEXT,
    description TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
`);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.get("/devis", (_, res) => res.sendFile(path.join(__dirname, "public", "devis.html")));
app.get("/client", (_, res) => res.sendFile(path.join(__dirname, "public", "client.html")));
app.get("/artisan", (_, res) => res.sendFile(path.join(__dirname, "public", "artisan.html")));
app.get("/admin", (_, res) => res.sendFile(path.join(__dirname, "public", "admin.html")));

app.post("/api/devis", (req, res) => {
  const { nom, telephone, email, ville, typeTravaux, budget, delai, description } = req.body || {};
  if (!nom || !telephone || !email || !ville || !typeTravaux || !description || String(description).length < 10) {
    return res.status(400).json({ error: "Merci de remplir les champs obligatoires (*) (description min 10 caractères)." });
  }
  const createdAt = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO demandes (nom, telephone, email, ville, typeTravaux, budget, delai, description, createdAt)
    VALUES (@nom, @telephone, @email, @ville, @typeTravaux, @budget, @delai, @description, @createdAt)
  `);
  const info = stmt.run({
    nom, telephone, email, ville, typeTravaux,
    budget: budget || "", delai: delai || "", description, createdAt
  });
  return res.status(201).json({ ok: true, id: info.lastInsertRowid });
});

app.get("/api/admin/demandes", (_req, res) => {
  const rows = db.prepare("SELECT * FROM demandes ORDER BY id DESC LIMIT 200").all();
  res.json({ demandes: rows });
});

app.listen(PORT, () => {
  console.log(`✅ CourtagePro (premium) : http://localhost:${PORT}`);
});
