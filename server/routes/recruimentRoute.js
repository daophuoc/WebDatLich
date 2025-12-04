import express from "express";
import { getRecruiment, getRecruimentDepart } from "../connect/recruiment.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const tuyendung = await getRecruiment();
    if (!tuyendung) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy thông tin tuyển dụng" });
    }
    res.json(tuyendung);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
///department/:departmentId: định đường dẫn với tham số departmentId
router.get("/department/:departmentId", async (req, res) => {
  try {
    const departmentId = req.params.departmentId; //lấy tham số departmentId từ đường dẫn URL
    const tuyendung = await getRecruimentDepart(departmentId);
    if (!tuyendung || tuyendung.length === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy thông tin tuyển dụng" });
    }
    //phản hồi lại frontend
    res.json(tuyendung);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export default router;
