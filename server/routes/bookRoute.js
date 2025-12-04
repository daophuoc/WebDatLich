import express from "express";
import {
  getBooking,
  addBooking,
  deleteBooking,
  getBookingId,
  updateBooking,
  updateBookingStatus,
  getBookingByUser,
} from "../connect/book.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const lichkham = await getBooking();
    res.json(lichkham);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});
//lấy lịch khám theo user_id
router.get("/user/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const data = await getBookingByUser(userId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const booking = req.body; //res.body là dữ liệu gửi lên từ client (form.value bên TabBook.vue)
    const newId = await addBooking(booking);
    res.status(201).json({ message: "Đặt lịch thành công", id: newId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id; //lấy id từ tham số đường dẫn
    const booking = await getBookingId(id);
    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});
//update
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const booking = req.body;
    const updatedBooking = await updateBooking(id, booking);
    res.json(updatedBooking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});
//update trạng thái lịch khám
router.put("/:id/status", async (req, res) => {
  try {
    const id = req.params.id;
    const { trangthai } = req.body;
    const updatedStatus = await updateBookingStatus(id, trangthai);

    if (updatedStatus) {
      res.json({ message: "Cập nhập trạng thái thành công!" });
    } else {
      res.status(400).json({ message: "Không tìm thấy lịch khám!" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});

//xóa lịch khám
router.delete("/:id", async (req, res) => {
  try {
    const bookId = req.params.id; //khi bấm xóa id = 1 bên frontend thì id được truyền đến đây
    const deleteId = await deleteBooking(bookId);
    if (deleteId) {
      res.status(200).json({ message: "Xóa lịch khám thành công" });
    } else {
      res.status(404).json({ message: "Không tìm thấy lịch khám" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
