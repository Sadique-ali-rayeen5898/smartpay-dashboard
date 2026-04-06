require("dotenv").config();
console.log("ENV PASSWORD:", process.env.DB_PASSWORD);
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("Database error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

app.get("/transactions", (req, res) => {
  db.query("SELECT * FROM transactions ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.post("/transactions", (req, res) => {
  const { username, amount } = req.body;

  const date = new Date().toLocaleString();
  const status = "success";

  //const sql = "INSERT INTO transactions (username, amount, date) VALUES (?, ?, ?)";
  const sql = "INSERT INTO transactions (username, amount, date, status) VALUES (?, ?, ?, ?)";

  db.query(sql, [username, amount, date, status], (err, result) => {
    if (err) return res.status(500).send(err);

    res.json({
      id: result.insertId,
      username,
      amount,
      date,
      status,
    });
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});