const express = require("express");
const mysql = require("mysql");
const bcrypt = require("bcrypt");
const session = require("express-session");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-only-secret",
    resave: false,
    saveUninitialized: true,
  })
);

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "users_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "views/login.html"))
);
app.get("/register", (req, res) =>
  res.sendFile(path.join(__dirname, "views/register.html"))
);
app.get("/home", (req, res) => {
  if (!req.session.user) return res.redirect("/");
  res.sendFile(path.join(__dirname, "views/home.html"));
});

app.post("/register", async (req, res) => {
  const { first_name, last_name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)",
    [first_name, last_name, email, hashed],
    (err) => {
      if (err) return res.send("Error: Email exists or DB issue.");
      res.redirect("/");
    }
  );
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) throw err;

      if (result.length === 0) return res.send("User not found!");

      const match = await bcrypt.compare(password, result[0].password);
      if (!match) return res.send("Incorrect password!");

      req.session.user = result[0];
      res.redirect("/home");
    }
  );
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

app.listen(3000, () => console.log("Running at http://localhost:3000"));
