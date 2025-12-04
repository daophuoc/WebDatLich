import express from "express";
import { getAllChuyenKhoa, getChuyenKhoa } from "../connect/database.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const chuyenkhoa = await getAllChuyenKhoa();
    res.json(chuyenkhoa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const chuyenkhoa = await getChuyenKhoa(id);
    res.json(chuyenkhoa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export default router;
