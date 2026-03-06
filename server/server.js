const express = require('express');
const http = require('http'); // <--- TAMBAHKAN BARIS INI
const { Server } = require('socket.io'); 
const dotenv = require('dotenv');
const cors = require('cors');
const cloudinary = require('cloudinary').v2;



// 1. LOAD ENV
dotenv.config();

// 2. DATABASE
const connectDB = require('./config/db');
connectDB();

const app = express();

// 3. WRAP APP DENGAN HTTP SERVER (Untuk Socket.io)
const server = http.createServer(app); 

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Sesuaikan dengan port Vite kamu
    methods: ["GET", "POST"]
  }
});

// ... middleware app.use(cors()) dll tetap di bawahnya ...
app.use(cors());
app.use(express.json());

// 4. SOCKET LOGIC
io.on('connection', (socket) => {
  socket.on('join_task', (taskId) => {
    socket.join(taskId);
  });

  socket.on('send_message', (data) => {
    io.to(data.taskId).emit('receive_message', data);
  });
});

// ... routes tetap sama ...
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

// 5. LISTEN PAKAI server, BUKAN app
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server & Socket running on port ${PORT}`);
});