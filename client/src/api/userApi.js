import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

export const loginUser = async (userData) => {
  try {
    const res = await api.post("/nguoidung/login", userData);
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu người dùng không thành công", error);
  }
};

export const getAllUser = async () => {
  try {
    const res = await api.get("/nguoidung");
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu người dùng", error);
  }
};
export const addUser = async (user) => {
  try {
    const res = await api.post("/nguoidung", user);
    return res.data;
  } catch (error) {
    console.error("Lỗi thêm người dùng", error);
  }
};

export const registerUser = async (user) => {
  try {
    const res = await api.post("/nguoidung/dangky", user);
    return res.data;
  } catch (error) {
    console.error("Lỗi đăng ký người dùng", error);
  }
};

export const getUserById = async (id) => {
  try {
    const res = await api.get(`/nguoidung/${id}`);
    return res.data;
  } catch (error) {
    console.log("Lỗi lấy dữ liệu người dùng theo ID", error);
  }
};

export const updateUser = async (id, user) => {
  try {
    const res = await api.put(`/nguoidung/${id}`, user);
    return res.data;
  } catch (error) {
    console.log("Lỗi cập nhật dữ liệu người dùng", error);
  }
};
export const deleteUser = async (userId) => {
  try {
    const res = await api.delete(`/nguoidung/${userId}`);
    return res.data;
  } catch (error) {
    console.log("Lỗi xóa người dùng", error);
  }
};

export const resetPassword = async (email, mat_khau) => {
  try {
    const res = await api.post("/nguoidung/reset-password", {
      email,
      mat_khau,
    });
    return res.data;
  } catch (err) {
    console.error("Lấy dữ liệu không thành công: ", err);
  }
};

export const updatedRole = async (id, role) => {
  try {
    const res = await api.put(`/nguoidung/${id}/role`, { role: role });
    return res.data;
  } catch (err) {
    console.error("Lỗi lấy dữ liệu trạng thái: ", err);
  }
};
