const express = require('express');
const http = require('http');
const { Server } = require('socket.io'); 
const dotenv = require('dotenv');
const cors = require('cors');
const Message = require('./models/Message'); // Pastikan model Message sudah dibuat

dotenv.config();

const connectDB = require('./config/db');
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app); 

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Sesuaikan dengan port Vite kamu
    methods: ["GET", "POST"]
  }
});

// --- SOCKET LOGIC DENGAN DATABASE ---
io.on('connection', (socket) => {
  console.log('User connected to Socket');

  socket.on('join_task', async (taskId) => {
    socket.join(taskId);
    console.log(`User join room: ${taskId}`);

    // AMBIL CHAT LAMA DARI DATABASE SAAT USER MASUK
    try {
      const oldMessages = await Message.find({ taskId }).sort('createdAt');
      socket.emit('load_messages', oldMessages); // Kirim riwayat ke user tersebut
    } catch (err) {
      console.error('Gagal memuat pesan lama:', err);
    }
  });

  socket.on('send_message', async (data) => {
    try {
      // SIMPAN KE DATABASE TERLEBIH DAHULU
      const savedMsg = await Message.create({
        taskId: data.taskId,
        sender: data.sender,
        text: data.text
      });
      
      // KIRIM PESAN YANG SUDAH TERSIMPAN KE SEMUA ORANG DI ROOM
      io.to(data.taskId).emit('receive_message', savedMsg);
    } catch (err) {
      console.error('Gagal menyimpan pesan:', err);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server & Socket running on port ${PORT}`);
});