import mongoose from "mongoose";

// kết nối đến database là hàm bất đồng bộ
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION_STRING); //
    console.log("Kết nối tới cơ sở dữ liệu thành công");
  } catch (error) {
    console.log("Lôi kết nối tới Cơ sở dữ liệu thất bại", error);
    process.exit(1); //dừng chương trình nếu không kết nối được với database
  }
};
