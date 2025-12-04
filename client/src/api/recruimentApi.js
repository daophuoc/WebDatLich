import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

export const getRecruiment = async () => {
  try {
    const res = await api.get("/tuyendung");
    return res.data;
  } catch (error) {
    console.log("Lỗi lấy dữ liệu: ", error);
  }
};

export const getRecruimentDepart = async (departmentId) => {
  try {
    const res = await api.get(`/tuyendung/department/${departmentId}`);
    return res.data;
  } catch (error) {
    console.error(
      "Lỗi khi gọi API chuyên khoa:",
      error.response?.data || error.message
    );
    return [];
  }
};
