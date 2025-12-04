import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

//lấy toàn bộ dữ liệu bài viết
export const getPosts = async () => {
  try {
    const res = await api.get("/baiviet");
    return res.data;
  } catch (error) {
    console.log("Có lỗi khi lấy dữ liệu: ", error);
  }
};
export const getPostId = async (id) => {
  try {
    const res = await api.get(`/baiviet/${id}`);
    return res.data;
  } catch (error) {
    console.log("Lỗi dữ liêu: ", error);
  }
};
