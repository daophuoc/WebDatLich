import mysql from "mysql2";
import dontenv from "dotenv";
dontenv.config();
const pool = mysql
  .createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  })
  .promise();

export async function getAllService() {
  const [rows] = await pool.query("SELECT * FROM dichvu");
  return rows;
}
export async function getService(id) {
  const [rows] = await pool.query("SELECT * FROM dichvu WHERE id = ?", [id]);
  return rows[0];
}
