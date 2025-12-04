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

export async function getRecruiment() {
  const [rows] = await pool.query("SELECT * FROM tuyendung");
  return rows;
}
//truy vấn database theo chuyenkhoa_id == departmentId
export async function getRecruimentDepart(departmentId) {
  const [rows] = await pool.query(
    "SELECT * FROM tuyendung WHERE chuyenkhoa_id = ?",
    [departmentId]
  );
  return rows;
}
