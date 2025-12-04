import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();
const pool = mysql
  .createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  })
  .promise();

export async function getAllDoctor() {
  const [rows] = await pool.query(
    "SELECT * FROM nguoidung WHERE role = 'doctor'"
  );
  return rows;
}

export async function getDoctor(id) {
  const [rows] = await pool.query(
    "SELECT * FROM nguoidung WHERE role = 'doctor' AND id = ?",
    [id]
  );
  return rows[0];
}

//departmentId = chuyenkhoa_id
export async function getDoctorDepartment(departmentId) {
  const [rows] = await pool.query(
    "SELECT * FROM nguoidung WHERE role = 'doctor' AND chuyenkhoa_id = ?",
    [departmentId]
  );
  return rows;
}
