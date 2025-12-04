import express from "express";
import {
  getAllUser,
  getUserId,
  loginUser,
  updateUser,
  addUser,
  deleteUser,
  Register,
  resetPassword,
  updateUserStatus,
} from "../connect/user.js";
const router = express.Router();

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const nguoidung = await getUserId(id);
    res.json(nguoidung);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { sdt, mat_khau } = req.body;

    if (!sdt || !mat_khau) {
      return res.status(400).json({ message: "Thiếu sdt || mật khẩu" });
    }

    const user = await loginUser(sdt, mat_khau);
    if (!user) {
      return res.status(400).json({ message: "Sai thông tin tài khoản" });
    }
    res.json({
      message: "Đăng nhập thành công",
      user: {
        id: user.id,
        ho_ten: user.ho_ten,
        sdt: user.sdt,
        role: user.role,
      },
    });
    console.log(req.body);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const user = req.body;
    const newUser = await addUser(user);
    res
      .status(201)
      .json({ message: "Thêm người dùng thành công", user: newUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.post("/dangky", async (req, res) => {
  try {
    const user = req.body;
    const newUser = await Register(user);
    res.status(201).json({ message: "Đăng ký thành công", user: newUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//admin
router.get("/", async (req, res) => {
  try {
    const users = await getAllUser();
    res.json(users);
  } catch (error) {
    res.status(500).json("Lỗi lấy dữ liệu người dùng không thành công");
  }
});

//update
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = req.body;
    const updated = await updateUser(id, user);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//delete user
router.delete("/:id", async (req, rss) => {
  try {
    const id = req.params.id;
    const deletedUser = await deleteUser(id);
    if (deletedUser) {
      res
        .status(200)
        .json({ message: `Xóa người dùng có id = ${id} thành công` });
    } else {
      res.status(404).json({ message: "Không tìm thấy người dùng" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/reset-password", async (req, res) => {
  try {
    const { email, mat_khau } = req.body;
    if (!email || !mat_khau) {
      return res.status(400).json({ message: "Thiếu email hoặc mật khẩu" });
    }
    const ok = await resetPassword(email, mat_khau);
    if (!ok) {
      return res.status(400).json({ message: "Email không tồn tại" });
    }

    res.json({ success: true, message: "Đổi mật khẩu thành công" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id/role", async (req, res) => {
  try {
    const id = req.params.id;
    const { role } = req.body;
    const updatedRole = await updateUserStatus(id, role);

    if (updatedRole) {
      res.json({ message: "Cập nhập trạng thái thành công!" });
    } else {
      res.status(400).json({ message: "Không tìm thấy lịch khám!" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server!" });
  }
});

export default router;
