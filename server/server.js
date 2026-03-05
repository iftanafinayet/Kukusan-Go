const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cloudinary = require('cloudinary').v2;

// LOAD ENV
dotenv.config();

// DATABASE
const connectDB = require('./config/db');
connectDB();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// CLOUDINARY CONFIG (Wajib ada api_key & api_secret)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// ROUTES
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

app.get('/', (req, res) => res.send('Kukusan-Go API Running 🚀'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));