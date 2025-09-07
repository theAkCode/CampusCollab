import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",       // change to your MySQL user
  password: "1234",       // change to your MySQL password
  database: "studentSkillsdb"
});
