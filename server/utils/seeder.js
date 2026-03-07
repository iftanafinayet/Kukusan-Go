const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Task = require('../models/Task');
const User = require('../models/User');

dotenv.config();

const cleanDatabase = async () => {
  try {
    // 1. Koneksi ke MongoDB Atlas
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🔗 Terhubung ke MongoDB...');

    // 2. Membersihkan semua data tugas
    console.log('🗑️  Sedang membersihkan data Tugas (Tasks)...');
    await Task.deleteMany();
    
    // Opsional: Jika ingin menghapus user juga, buka komen di bawah
    // await User.deleteMany();

    console.log('✅ Database berhasil dikosongkan!');
    
    // 3. Menutup koneksi secara aman
    process.exit();
  } catch (error) {
    console.error(`❌ Error saat membersihkan data: ${error.message}`);
    process.exit(1); // Keluar dengan kode error
  }
};

cleanDatabase();