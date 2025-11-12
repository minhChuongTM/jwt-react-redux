--- BACKEND ---
1. Cài đặt môi trường
- express : #Công dụng của express tạo server(dễ đọc dễ mở rộng hơn so với dung Node.js ((xây dưng api hoặc website dễ dàng trong Node.js)).
- nodemon : #Để mỗi lần lưu code thì sever sẽ tự động chạy lại.
- mongoose : #Để làm việc với mongodb.
- dotenv : #Cho phép truy cập vào các biến môi trường trong file .env.
- cors : #CORS (viết tắt của Cross-Origin Resource Sharing) là cơ chế bảo mật của trình duyệt — nó quy định xem trang web có được phép gọi dữ liệu từ một domain khác hay không. Là cơ chế bảo mật giúp kiểm soát truy cập giữa các domain khác nhau.
- jsonwebtoken : #jwt tạo và xác thực token
- bcrypt : # để mã hóa password
- cookie-parser : # giúp đọc cookie từ request
- yarn init/npm init để tạo file package.json

- tải và cài postman : #postman cho xuất ra api collection, từ bộ collection đó cho phép 1 trang khác tạo tài liệu

#Cấu trúc thư mục dự án
-- src/server.js
-- src/controllers #phần sử lý logic cho từng tính năng
-- src/middlewares # chứa những hàm chạy trang giữa request(request: yêu cầu) vả response (response: trả về dữ liệu)
-- src/routes #định nghỉa các đường dẫn api
-- src/libs #Chứa các hàm tiện ích và thư viện
-- src/models # Nơi định nghĩa các schema và mongoDB
-- file .env # bảo vệ database tài khoảng và mật khẩu
---trong file .env tạo CONNECTION_STRING= dán đường dẫn mogoDB đã tạo, PORT=số cổng

#trong file package.json
-- them "type":"module" vào package.json để không báo warning
-- thêm "dev":"nodemon server.js"  trong package.json phần script:{} tự reload mỗi lần code thay đổi
-- them "start":"node server.js" chạy server thật bằng node

# models/user.js tạo tính năng đăng ký người dùng

-------- FRONTEND ---------