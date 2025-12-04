import express from "express";
import cors from "cors";
import chuyenKhoaRoutes from "./routes/chuyenKhoa.js";
import bookRoutes from "./routes/bookRoute.js";
import serviceRoutes from "./routes/serviceRoute.js";
import postRoutes from "./routes/postRoute.js";
import doctorRoutes from "./routes/doctorRoute.js";
import recruimentRoutes from "./routes/recruimentRoute.js";
import userRoutes from "./routes/userRoute.js";
import messageRoute from "./routes/messageRoute.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/chuyenkhoa", chuyenKhoaRoutes);
app.use("/lichkham", bookRoutes);
app.use("/dichvu", serviceRoutes);
app.use("/baiviet", postRoutes);
app.use("/bacsi", doctorRoutes);
app.use("/tuyendung", recruimentRoutes);
app.use("/nguoidung", userRoutes);
app.use("/messages", messageRoute);
//lắng nghe cổng 3000
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
