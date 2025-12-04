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

export async function sendMessage(chat) {
  const { sender_id, receiver_id, message } = chat;

  const [result] = await pool.query(
    `INSERT INTO messages (sender_id, receiver_id, message) 
     VALUES (?, ?, ?)`,
    [sender_id, receiver_id, message]
  );

  return {
    id: result.insertId,
    sender_id,
    receiver_id,
    message,
  };
}

export async function getMessage(user1, user2) {
  const [rows] = await pool.query(
    `SELECT * FROM messages
     WHERE (sender_id = ? AND receiver_id = ?)
        OR (sender_id = ? AND receiver_id = ?)
     ORDER BY created_at ASC`,
    [user1, user2, user2, user1]
  );

  return rows;
}

export async function getAllMessages() {
  const [result] = await pool.query(`SELECT * FROM messages`);
  return result;
}

export async function deleteMessage(id) {
  const [result] = await pool.query(`DELETE FROM messages WHERE id = ?`, [id]);
  return result.affectedRows;
}

export async function updateDanhgia(id, danhgia) {
  const [result] = await pool.query(
    `UPDATE danh_gia SET danhgia = ? WHERE id = ?`,
    [danhgia, id]
  );
  return result.affectedRows;
}
export async function updateDanhgiaByUser(user_id, danhgia) {
  const [result] = await pool.query(
    `UPDATE danh_gia SET danhgia = ?, created_at = NOW() WHERE user_id = ?`,
    [danhgia, user_id]
  );
  return result.affectedRows;
}

export async function getAllDanhgia() {
  const [result] = await pool.query(
    "SELECT * FROM danh_gia ORDER BY created_at DESC"
  );
  return result;
}
