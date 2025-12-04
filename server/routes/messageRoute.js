import express from "express";
import {
  sendMessage,
  getMessage,
  getAllMessages,
  deleteMessage,
  updateDanhgia,
  getAllDanhgia,
  updateDanhgiaByUser,
} from "../connect/message.js";

const router = express.Router();

router.post("/send", async (req, res) => {
  try {
    const data = await sendMessage(req.body);
    res.json({ status: "success", data });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

router.put("/danhgia/user/:user_id", async (req, res) => {
  try {
    const user_id = req.params.user_id;
    const { danhgia } = req.body;

    const updatedDanhgia = await updateDanhgiaByUser(user_id, danhgia);
    if (updatedDanhgia) {
      res.status(200).json({ message: `Gửi đánh giá thành công` });
    } else {
      res.status(404).json({ message: "Gửi đánh giá thất bại" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});

router.get("/danhgia", async (req, res) => {
  try {
    const data = await getAllDanhgia();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server!" });
  }
});
router.get("/:user1/:user2", async (req, res) => {
  const { user1, user2 } = req.params;

  try {
    const messages = await getMessage(user1, user2);
    res.json({ status: "success", messages });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

router.get("/", async (req, res) => {
  try {
    const message = await getAllMessages();
    res.json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await deleteMessage(id);
    if (deleted) {
      res
        .status(200)
        .json({ message: `Xóa tin nhắn có id = ${id} thành công` });
    } else {
      res.status(404).json({ message: "Không tìm thấy tin nhắn" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});

export default router;
