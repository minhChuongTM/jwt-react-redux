import e from "express";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true
    },
    hashedPassword: { // lưu password sau khi được mã hóa
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    displayName: {
      type: String,
      required: true,
      trim: true
    },
    urlAvatar: {
      type: String, //link cnd để hiển thị hình
      required: true
    },
    avatarId: {
      type: String // Cloudinary public_id để xóa ảnh
    },
    bio: {
      type: String, // mô tả ngắn người dùng
      trim: true,
      max_length: 500 // số lượng ký tự tùy chỉnh
    },
    phone: {
      type: String,
      sparse: true, // cho phép null nhưng không được trùng
      unique: true // duy nhất
    }
  },
  {
    timestamps: true // tự động thêm 2 trường createdAdd và updatedAdd
  }
);

// Tạo model và export
const User = mongoose.model("User", userSchema);
export default User;

