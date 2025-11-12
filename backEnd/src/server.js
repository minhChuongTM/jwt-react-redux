import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./libs/db.js";
import authRoute from "./routers/authRoute.js";


dotenv.config(); //load các biến môi trường

// DEBUG: In ra biến môi trường để kiểm tra xem nó đã được tải chưa
console.log(
  "CONNECTION_STRING from server.js:",
  process.env.CONNECTION_STRING
);

const app = express();
const PORT = process.env.PORT || 5001;

//middlewares giúp express hiểu và đọc được request body dưới dạng json
app.use(express.json());

// public routes
app.use("/api/auth", authRoute);

// private routers

// Hàm để khởi động server
connectDB().then(() => { //connectDB() chạy xong mới tới chạy đoạn app.listen bên trong
  app.listen(PORT, () => {
    console.log(`Server chạy trên cổng ${PORT}`);
  });
});

// const startServer = async () => {
//   try {
//     await connectDB(); // Chờ kết nối DB thành công
//     app.listen(PORT, () => {
//       console.log(`Server is running on port ${PORT}`);
//     });
//   } catch (error) {}
// };

// startServer();
