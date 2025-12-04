import express from "express";
import { getAllService, getService } from "../connect/service.js";
const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const service = await getAllService();
    res.json(service);
  } catch (err) {
    res.status(500).json(console.error(err));
  }
});
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const service = await getService(id);

    if (!service) {
      return res.status(404).json({ message: "Dịch vụ mất kết nối" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
export default router;
