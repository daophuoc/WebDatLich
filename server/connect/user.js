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

export async function getAllUser() {
  const [rows] = await pool.query(
    "SELECT id, ho_ten, diachi, email, sdt,role FROM nguoidung"
  );
  return rows;
}
export async function getUserId(id) {
  const [rows] = await pool.query("SELECT * FROM nguoidung WHERE id = ?", [id]);
  return rows[0];
}

export async function addUser(user) {
  const { ho_ten, diachi, sdt, email, mat_khau, role } = user;
  const [result] = await pool.query(
    `INSERT INTO nguoidung(ho_ten, diachi, sdt, email, mat_khau, role) VALUES (?, ?, ?, ?, ?, ?)`,
    [ho_ten, diachi, sdt, email, mat_khau, role]
  );
  return {
    id: result.insertId,
    ho_ten,
    diachi,
    sdt,
    email,
    role,
  };
}

export async function Register(user) {
  const { ho_ten, diachi, email, sdt, mat_khau, role } = user;
  const [result] = await pool.query(
    `INSERT INTO nguoidung(ho_ten,diachi, email, sdt, mat_khau, role) VALUES (?, ?, ?, ?, ?, ?)`,
    [ho_ten, diachi, email, sdt, mat_khau, role]
  );
  return {
    id: result.insertId,
    ho_ten,
    diachi,
    email,
    sdt,
    role,
  };
}

export async function updateUser(id, user) {
  const { ho_ten, diachi, sdt, email, role } = user;
  const [reuslt] = await pool.query(
    `UPDATE nguoidung SET ho_ten = ?, diachi = ?, sdt = ?, email = ?, role = ? WHERE id = ?`,
    [ho_ten, diachi, sdt, email, role, id]
  );
  return reuslt.affectedRows;
}
export async function deleteUser(userId) {
  const [result] = await pool.query(`DELETE FROM nguoidung WHERE id = ?`, [
    userId,
  ]);
  return result.affectedRows;
}

//hàm kiểm tra email, sdt, pass
export async function loginUser(sdt, mat_khau) {
  const [rows] = await pool.query(
    "SELECT id, ho_ten, sdt, email, role FROM nguoidung WHERE sdt = ? AND mat_khau = ?",
    [sdt, mat_khau]
  );
  return rows[0];
}

//đổi mật khẩu
export async function resetPassword(email, mat_khau) {
  const [user] = await pool.query("SELECT * FROM nguoidung WHERE email = ?", [
    email,
  ]);

  if (user.length === 0) return false;

  await pool.query("UPDATE nguoidung SET mat_khau = ? WHERE email = ?", [
    mat_khau,
    email,
  ]);
  return true;
}

export async function updateUserStatus(id, role) {
  const [result] = await pool.query(
    `UPDATE nguoidung SET role = ? WHERE id = ?`,
    [role, id]
  );
  return result.affectedRows;
}
