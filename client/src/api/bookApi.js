import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

export const getBookings = async () => {
  try {
    const res = await api.get("/lichkham");
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu lịch khám: ", error);
  }
};
export const getDoctors = async () => {
  try {
    const res = await api.get("/lichkham/doctors");
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu ds bác sĩ: ", error);
  }
};

export const getBookingId = async (id) => {
  try {
    const res = await api.get(`/lichkham/${id}`);
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu lịch khám theo id : ", error);
  }
};

export const getBookingByUser = async (userId) => {
  try {
    const res = await api.get(`/lichkham/user/${userId}`);
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu lịch khám theo người dùng : ", error);
  }
};

export const addBooking = async (booking) => {
  try {
    const add = await api.post("/lichkham", booking);
    return add.data;
  } catch (error) {
    console.error("Lỗi thêm lịch khám: ", error);
  }
};

export const getBusyHours = async (bacsi_id, ngaytao) => {
  const res = await api.get("/lichkham/busy", {
    params: { bacsi_id, ngaytao },
  });
  return res.data;
};
export const updateBooking = async (id, booking) => {
  try {
    const up = await api.put(`/lichkham/${id}`, booking);
    return up.data;
  } catch (error) {
    console.error("Lỗi cập nhật lịch khám: ", error);
  }
};

export const deleteBooking = async (bookId) => {
  try {
    //nhận yêu cầu  truy cập vào api xóa với id tương ứng
    const del = await api.delete(`/lichkham/${bookId}`);
    return del.data;
  } catch (error) {
    console.error("Lỗi xóa lịch khám: ", error);
  }
};

export const updateBookingStatus = async (id, status) => {
  try {
    const res = await api.put(`/lichkham/${id}/status`, { trangthai: status });
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu trạng thái: ", error);
  }
};
