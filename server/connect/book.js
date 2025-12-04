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

//thêm lịch khám
export async function addBooking(booking) {
  const { hoten, ngaytao, sdt, diachi, nhucau } = booking;
  const [result] = await pool.query(
    `INSERT INTO lichkham( hoten, ngaytao, sdt, diachi, nhucau ) VALUES ( ?, ?, ?, ?, ?)`,
    [hoten, ngaytao, sdt, diachi, nhucau]
  );
  return {
    id: result.insertId,
    hoten,
    ngaytao,
    sdt,
    diachi,
    nhucau,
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
  const { hoten, ngaytao, sdt, diachi, nhucau } = booking;
  const [result] = await pool.query(
    `UPDATE lichkham SET hoten = ?, ngaytao = ?, sdt = ?, diachi = ?, nhucau = ? WHERE id = ?`,
    [hoten, ngaytao, sdt, diachi, nhucau, id]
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
