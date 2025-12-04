import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

export const getDoctor = async () => {
  try {
    const res = await api.get("/bacsi");
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu: ", error);
  }
};

export const getDoctorId = async (id) => {
  try {
    const res = await api.get(`/bacsi/${id}`);
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu: ", error);
  }
};

export const getDoctorDepartment = async (departmentId) => {
  try {
    const res = await api.get(`/bacsi/department/${departmentId}`);
    console.log("Phản hồi từ server:", res.data);
    return res.data;
  } catch (error) {
    console.error(
      "Lỗi khi gọi API chuyên khoa:",
      error.response?.data || error.message
    );
    return []; // Tránh undefined
  }
};
