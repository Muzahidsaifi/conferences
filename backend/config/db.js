import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "@Mulhera123",
  database: "conference_db"
});

console.log("MySQL Database Connected");
