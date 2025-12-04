import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

export const getDepartment = async () => {
  try {
    const res = await api.get("/chuyenkhoa");
    return res.data;
  } catch (error) {
    console.error("Lỗi dữ liệu chuyên khoa: ", error);
  }
};

export const getDepartmentId = async (id) => {
  try {
    const res = await api.get(`/chuyenkhoa/${id}`);
    return res.data;
  } catch (error) {
    console.error("Lỗi dữ liệu chuyên khoa với id: ", error);
  }
};
