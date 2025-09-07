import express from "express";
import { pool } from "./db.js";

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index");
});


app.get("/add-student", (req, res) => {
  res.render("addStudent");
});


app.post("/add-student", async (req, res) => {
  const { usn, name, branch } = req.body;
  
    await pool.execute(
      "INSERT INTO Student (usn, name, branch) VALUES (?, ?, ?)",
      [usn, name, branch]
    );
    res.redirect("/students");
  
});


app.get("/students", async (req, res) => {
  
    const [students] = await pool.execute("SELECT * FROM Student");
    res.render("studentSkills", { students });
  
});


app.get("/add-skill", (req, res) => {
  res.render("addSkill");
});


app.post("/add-skill", async (req, res) => {
  const { usn, skill } = req.body;
  
    await pool.execute("INSERT INTO Skills (usn, skill) VALUES (?, ?)", [usn, skill]);
    res.redirect("/student-skills/" + usn);
  
});



app.get("/student-skills/:usn", async (req, res) => {
  const { usn } = req.params;
 
    const [skills] = await pool.execute("SELECT * FROM Skills WHERE usn = ?", [usn]);
    res.render("studentSkills", { students: skills, usn });
  
});


app.get("/search-skill", (req, res) => {
  res.render("searchSkill");
});


app.post("/search-skill", async (req, res) => {
  const { skill } = req.body;
  
    const [students] = await pool.execute(
      `SELECT s.usn, s.name, s.branch, sk.skill 
       FROM Student s
       JOIN Skills sk ON s.usn = sk.usn
       WHERE LOWER(sk.skill) = LOWER(?)`,
      [skill]
    );
    res.render("studentSkills", { students });
  
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
