import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

// Gửi tin nhắn
export async function sendMessageAPI(sender_id, receiver_id, message) {
  try {
    const res = await api.post("/messages/send", {
      sender_id,
      receiver_id,
      message,
    });
    return res.data;
  } catch (err) {
    console.error("Lỗi gửi tin nhắn:", err);
    return { status: "error", error: err };
  }
}

export async function getMessagesAPI(user1, user2) {
  try {
    const res = await api.get(`/messages/${user1}/${user2}`);
    if (res.data.status === "success") return res.data.messages;
    return [];
  } catch (err) {
    console.error("Lỗi lấy tin nhắn:", err);
    return [];
  }
}

export async function getAllMessages() {
  try {
    const res = await api.get("/messages");
    return res.data;
  } catch (error) {
    console.erro("Lỗi lấy dữ liệu người dùng", error);
  }
}
export async function deleteMessages(id) {
  try {
    const res = await api.delete(`/messages/${id}`);
    return res.data;
  } catch (error) {
    console.log("Lỗi xóa tin nhắn", error);
  }
}

export async function updateDanhgiaByUser(user_id, danhgia) {
  try {
    const res = await api.put(`/messages/danhgia/user/${user_id}`, { danhgia });
    return res.data;
  } catch (error) {
    console.log("Lỗi đánh giá", error);
  }
}

export async function getAllDanhgia() {
  try {
    const res = await api.get("/messages/danhgia");
    return res.data;
  } catch (error) {
    console.log("Lỗi load đánh giá:", error);
  }
}
