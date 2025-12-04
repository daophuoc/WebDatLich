import express from "express";
import {
  getDoctor,
  getAllDoctor,
  getDoctorDepartment,
} from "../connect/doctor.js";

const router = express.Router();

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const bacsi = await getDoctor(id);
    if (!bacsi) {
      return res.status(404).json({ message: "Không tìm thấy bác sĩ" });
    }
    res.json(bacsi);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const bacsi = await getAllDoctor();
    if (!bacsi) {
      return res.status(404).json({ message: "Không tìm thấy bác sĩ" });
    }
    res.json(bacsi);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/department/:departmentId", async (req, res) => {
  try {
    const departmentId = req.params.departmentId;
    const bacsi = await getDoctorDepartment(departmentId);
    if (!bacsi || bacsi.length === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy bác sĩ trong chuyên khoa này" });
    }
    res.json(bacsi);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export default router;
