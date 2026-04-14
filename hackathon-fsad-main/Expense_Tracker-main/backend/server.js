const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "abc@123", 
  database: "expense_tracker"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL ✅");
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get("/api/expenses", (req, res) => {
  const sql = "SELECT * FROM expenses";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

app.post("/api/expenses", (req, res) => {
  const { title, amount } = req.body;

  const sql = "INSERT INTO expenses (title, amount) VALUES (?, ?)";

  db.query(sql, [title, amount], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Expense added to DB ✅"
    });
  });
});

app.delete("/api/expenses/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM expenses WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Expense deleted ✅" });
  });
});

app.put("/api/expenses/:id", (req, res) => {
  const { id } = req.params;
  const { title, amount } = req.body;

  const sql = "UPDATE expenses SET title = ?, amount = ? WHERE id = ?";

  db.query(sql, [title, amount, id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Expense updated ✅" });
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});