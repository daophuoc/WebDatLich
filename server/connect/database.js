import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();
// Tạo kết nối đến cơ sở dữ liệu MySQL
const pool = mysql
  .createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  })
  .promise();

export async function getAllChuyenKhoa() {
  const [rows] = await pool.query("SELECT * FROM chuyenkhoa");
  return rows;
}
export async function getChuyenKhoa(id) {
  const [rows] = await pool.query("SELECT * FROM chuyenkhoa WHERE id = ? ", [
    id,
  ]);
  return rows[0];
}
