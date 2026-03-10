const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// SIGNUP
app.post("/signup", (req, res) => {

  const { email, password } = req.body;

  const sql = "INSERT INTO users (email, password) VALUES (?, ?)";

  db.query(sql, [email, password], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "User created" });

  });

});

//////
// LOGIN
app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {

    if (err) return res.status(500).json(err);

    if (result.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }

  });

});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});