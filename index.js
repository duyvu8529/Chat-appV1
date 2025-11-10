// Import các thư viện cần thiết
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

// Tạo app express và server HTTP
const app = express();
const server = http.createServer(app);

// Cấu hình Socket.IO cho server
const io = new Server(server, {
  cors: {
    origin: "*", // Cho phép mọi client kết nối
    methods: ["GET", "POST"]
  }
});

// Route mặc định
app.get("/", (req, res) => {
  res.send("🔥 Chat server đang hoạt động realtime!");
});

// Xử lý khi có người dùng kết nối
io.on("connection", (socket) => {
  console.log("✅ Một người dùng đã kết nối:", socket.id);

  // Khi client gửi tin nhắn
  socket.on("chatMessage", (msg) => {
    console.log(`💬 Tin nhắn từ ${socket.id}: ${msg}`);
    // Gửi lại tin nhắn cho tất cả client
    io.emit("chatMessage", msg);
  });

  // Khi người dùng ngắt kết nối
  socket.on("disconnect", () => {
    console.log("❌ Người dùng đã rời đi:", socket.id);
  });
});

// Khởi động server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server chạy tại cổng: ${PORT}`);
});