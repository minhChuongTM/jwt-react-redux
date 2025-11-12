import bcrypt from "bcrypt";
import User from "../models/UserSchema.js";

export const signUp = async (req, res) => {
  try {
    const { username, password, email, firstName, lastName } = req.body;
    if (!username || !password || !email || !firstName || !lastName) {
      return res
        .status(400)
        .json({
          message:
            "Không thể thiếu userName, password, email, firstName, lastName"
        });
    }
    // kiểm tra username tồn tại chưa
    const duplicate = await User.findOne({ username: username });

    if (duplicate) {
      return res.status(409).json({ message: "username đã tồn tại" });
    }

    // mã hóa password
    const hashedPassword = await bcrypt.hash(password, 10); // số lần bcrypt lặp để tạo ra kết quả cuối cùng tối đa là 12, tính theo số mũ

    // create new user
    await User.create({
      username,
      hashedPassword,
      email,
      displayName: `${firstName} ${lastName}`
    });

    // return
    return res.sendStatus(204); // 204 nghĩa là request thành công không cần gửi thêm data nào hết chì gủi data người dùng về khi đàng nhập thành công
  
} catch (error) {
    console.error("lỗi khi gọi signup", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};
