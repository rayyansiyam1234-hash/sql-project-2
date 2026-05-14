const express = require("express");
const path = require("path");
const port = 3000;
const sql = require("mysql2");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
const db = sql.createConnection({
  host: "localhost",
  user: "root",
  password: "N@ruto1234",
  database: "rayyan",
});
db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("connected to database");
  }
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
app.get("/", (req, res) => {
  const query =
    "SELECT name, email, job_position AS position, salary FROM users ORDER BY email ASC";

  db.query(query, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Error loading employees");
    }

    res.render("home", {
      employees: results,
      added: req.query.added === "1",
    });
  });
});

app.post("/submit", (req, res) => {
  const { name, email, position, salary } = req.body;

  const query = "INSERT INTO users SET ?";

  db.query(
    query,
    { name, email, job_position: position, salary },
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send("Error adding employee");
      }
      console.log("Employee added successfully");
      res.redirect("/?added=1");
    },
  );
});

app.post("/delete", (req, res) => {
  const { email } = req.body;
  const query = "DELETE FROM users WHERE email = ?";

  db.query(query, [email], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Error deleting employee");
    }
    res.redirect("/");
  });
});
