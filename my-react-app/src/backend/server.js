import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// ===== MySQL connection =====
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "charutanu",
  database: "auth_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});


// ===== REGISTER route =====
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (result.length > 0)
      return res.status(400).json({ message: "Email already registered" });

    db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password],
      (err) => {
        if (err) return res.status(500).json({ message: "Insert failed" });
        res.status(201).json({ message: "Registration successful!" });
      }
    );
  });
});

// ===== LOGIN route =====
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Database error" });
      if (result.length === 0)
        return res.status(401).json({ message: "Invalid email or password" });

      res.json({ message: "Login successful", user: result[0] });
    }
  );
});

// ===== Start server =====
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});