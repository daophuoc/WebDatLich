import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

export const getService = async () => {
  try {
    const res = await api.get("/dichvu");
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu: ", error);
  }
};

export const getServiceId = async (id) => {
  try {
    const res = await api.get(`/dichvu/${id}`);
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy dữ liệu với id: ", error);
  }
};
