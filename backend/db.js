const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "mysql",
  user: "root",
  password: "password",
  database: "auth_project",
  port: 3306
});

db.connect(err => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;