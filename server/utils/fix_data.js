const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Task = require('../models/Task');
const User = require('../models/User');

dotenv.config();

const fixMyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // 1. Cari User Nayet
    const myUser = await User.findOne({ email: 'iftanafinayet18@gmail.com' }); // Pastikan emailnya sesuai

    if (!myUser) {
      console.log('❌ User Nayet tidak ditemukan. Silakan cek email di database.');
      process.exit();
    }

    console.log(`🔗 Menghubungkan semua tugas ke ID: ${myUser._id} (Nayet)`);

    // 2. Update tugas "Stut Motor Mogok" jadi milik Nayet (Sedang Dikerjakan)
    await Task.updateMany(
      { title: /Stut Motor/i }, 
      { performer: myUser._id, status: 'taken' }
    );

    // 3. Update tugas "Bantu Pindahan Lemari" jadi milik Nayet (Riwayat Selesai)
    await Task.updateMany(
      { title: /Pindahan Lemari/i }, 
      { performer: myUser._id, status: 'completed' }
    );

    console.log('✅ Berhasil! Sekarang buka halaman Profile dan refresh.');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

fixMyData();