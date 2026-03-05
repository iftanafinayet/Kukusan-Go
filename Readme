# 🛵 Kukusan-Go

![MERN](https://img.shields.io/badge/stack-MERN-green)
![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)

**Digitizing Community Coordination in Kukusan Beji**

Kukusan-Go adalah platform **micro-task berbasis MERN Stack** yang dirancang untuk mempermudah koordinasi tugas harian di lingkungan padat penduduk sekitar **Universitas Indonesia**, khususnya wilayah **Kukusan Beji, Depok**.

Platform ini memungkinkan warga dan mahasiswa untuk dengan mudah **memposting, mengambil, dan menyelesaikan tugas kecil**, seperti:

* Titip beli makanan
* Mengantar barang
* Bantuan teknis sederhana

Tujuan utama Kukusan-Go adalah **menciptakan ekosistem bantuan komunitas yang cepat, transparan, dan terorganisir secara digital.**

---

# 🚀 Features

### 📌 Post Task with Evidence

Pengguna dapat memposting tugas dengan deskripsi serta **lampiran foto** sebagai bukti atau referensi.

* Image Upload powered by **Cloudinary**
* Upload menggunakan **Base64 Manual Integration**

### ⚡ Real-time Task Feed

Menampilkan daftar tugas terbaru dari warga atau mahasiswa sekitar secara cepat dan responsif.

### 📋 Task Management

Pengguna dapat mengelola aktivitas mereka melalui dua kategori utama:

* **Created Tasks** → tugas yang dibuat sendiri
* **Taken Tasks** → tugas yang sedang dikerjakan

### 🎨 Playful Tech UI

Interface modern dengan desain yang ringan dan responsif menggunakan:

* Tailwind CSS
* Lucide Icons
* Framer Motion

### 🔐 Secure Authentication

Sistem keamanan menggunakan **JWT (JSON Web Token)** untuk memastikan autentikasi pengguna yang aman.

---

# 🛠️ Tech Stack

## Frontend

* React.js (Vite)
* Tailwind CSS
* Lucide React
* Framer Motion

## Backend

* Node.js (v22+)
* Express.js

## Database

* MongoDB Atlas

## File & Image Handling

* Cloudinary (Manual Base64 Upload)
* Multer (Memory Storage)

---

# 📦 Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/nighwan/kukusan-go.git
cd kukusan-go
```

---

## 2️⃣ Backend Setup

Masuk ke folder **server** lalu install dependencies:

```bash
cd server
npm install
```

Buat file `.env` di dalam folder **server**:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=beji_kukusan_secret_123

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 3️⃣ Frontend Setup

Kembali ke root project dan install dependencies:

```bash
cd ..
npm install
```

---

# ▶️ Running the Application

Jalankan backend dan frontend menggunakan **dua terminal berbeda**.

### Terminal 1 — Backend

```bash
cd server
npm run dev
```

### Terminal 2 — Frontend

```bash
npm run dev
```

---

# 📂 Project Structure

```
kukusan-go/
│
├── server/
│   ├── config/          # Database connection
│   ├── controllers/     # Business logic (Auth & Task)
│   ├── middleware/      # Auth middleware & Multer config
│   ├── models/          # Mongoose schemas (User, Task)
│   ├── routes/          # API endpoints
│   └── server.js        # Application entry point
│
└── src/
    └── app/
        └── component/   # React components
            ├── HomeFeed
            ├── CreateTask
            └── TaskDetail
```

---

# 💡 Troubleshooting

Jika terjadi error:

### ❗ Invalid Signature pada Cloudinary

Pastikan:

* Variabel pada `.env` sudah benar
* Tidak ada **spasi tambahan setelah `API_SECRET`**
* Server sudah direstart setelah mengubah `.env`

Proyek ini menggunakan metode **Manual Base64 Upload ke Cloudinary** untuk meningkatkan stabilitas pada **Node.js v22**.

---

# 🧠 Future Improvements

Beberapa fitur yang direncanakan untuk pengembangan berikutnya:

* Real-time notification (WebSocket / Socket.io)
* Rating system untuk task helper
* Location-based task filtering
* Mobile-first optimization

---

# 🧑‍💻 Author

**Nayet Iftanafi**

Computer Science Student
CCIT FTUI

> "Dari Beji, oleh Beji, untuk Beji." 🛵
