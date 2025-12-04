import express from "express";
import { getPost, getAllPost } from "../connect/post.js";
const router = express.Router();

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const baiviet = await getPost(id);
    if (!baiviet) {
      return res.status(404).json({ message: "Không tìm thấy bài viết!" });
    }
    res.json(baiviet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const baiviet = await getAllPost();
    if (!baiviet) {
      return res.status(404).json({ message: "Danh sách post không tìm thấy" });
    }
    res.json(baiviet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export default router;
