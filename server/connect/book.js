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
//lấy giá trị
export async function getBooking() {
  const [rows] = await pool.query(`SELECT * FROM lichkham `);
  return rows;
}
export async function checkBookingConflict(bacsi_id, ngaytao, giokham) {
  const [rows] = await pool.query(
    `SELECT * FROM lichkham WHERE bacsi_id = ? AND ngaytao = ? AND giokham = ?`,
    [bacsi_id, ngaytao, giokham]
  );
  return rows.length > 0;
}

export async function getBusyHours(bacsi_id, ngaytao) {
  const [rows] = await pool.query(
    `SELECT giokham FROM lichkham WHERE bacsi_id = ? AND ngaytao = ?`,
    [bacsi_id, ngaytao]
  );
  return rows.map((r) => r.giokham);
}

//thêm lịch khám
export async function addBooking(booking) {
  const { user_id, bacsi_id, hoten, ngaytao, sdt, diachi, nhucau, giokham } =
    booking;
  const conflict = await checkBookingConflict(bacsi_id, ngaytao, giokham);
  if (conflict) {
    throw new Error("Bác sĩ đã có lịch khám ở giờ này!");
  }
  const [result] = await pool.query(
    `INSERT INTO lichkham( user_id ,bacsi_id ,hoten, ngaytao, sdt, diachi, nhucau, giokham ) VALUES ( ?,?, ?, ?, ?, ?, ?, ?)`,
    [user_id, bacsi_id, hoten, ngaytao, sdt, diachi, nhucau, giokham]
  );
  return {
    id: result.insertId,
    user_id,
    bacsi_id,
    hoten,
    ngaytao,
    sdt,
    diachi,
    nhucau,
    giokham,
  };
}

//xóa lịch khám
export async function deleteBooking(bookId) {
  const [result] = await pool.query(`DELETE FROM lichkham WHERE id = ?`, [
    bookId,
  ]);
  return result.affectedRows;
}

export async function getBookingId(id) {
  const [results] = await pool.query("SELECT * FROM lichkham WHERE id = ?", [
    id,
  ]);
  return results[0];
}

//update
export async function updateBooking(id, booking) {
  const { bacsi_id, hoten, ngaytao, sdt, diachi, nhucau } = booking;
  const [result] = await pool.query(
    `UPDATE lichkham SET bacsi_id = ?,hoten = ?, ngaytao = ?, sdt = ?, diachi = ?, nhucau = ? WHERE id = ?`,
    [, bacsi_id, hoten, ngaytao, sdt, diachi, nhucau, id]
  );
  return result.affectedRows;
}

export async function updateBookingStatus(id, status) {
  const [result] = await pool.query(
    `UPDATE lichkham SET trangthai = ? WHERE id = ?`,
    [status, id]
  );
  return result.affectedRows;
}

//lịch khám theo user_id
export async function getBookingByUser(user_id) {
  const [rows] = await pool.query(
    `SELECT * FROM lichkham WHERE user_id = ? ORDER BY ngaytao DESC`,
    [user_id]
  );

  return rows;
}

//ds bác sĩ
export async function getDoctor() {
  const [rows] = await pool.query(`SELECT * FROM bacsi`);
  return rows;
}
