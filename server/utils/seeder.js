const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Task = require('../models/Task');

// 1. Load env
dotenv.config({ path: './.env' });

// 2. Data Palsu (Mock Data) khas Kukusan Beji
const tasks = [
  {
    title: 'Bantu angkat Galon ke Lantai 3',
    description: 'Tolong belikan galon Aqua di depan gang, antar ke Kosan Biru kamar 302. Galon kosong ada di depan pintu.',
    location: 'Gang H. Amat, Kukusan',
    budget: 5000,
    requesterName: 'Budi Santoso'
  },
  {
    title: 'Stut Motor Mogok',
    description: 'Motor mogok di turunan Teknik, butuh stut sampai bengkel deket gerbang Kukusan.',
    location: 'Kukusan Teknik (Kutek)',
    budget: 15000,
    requesterName: 'Andi UI'
  },
  {
    title: 'Cari Kunci Motor Jatuh',
    description: 'Kunci motor Vario jatuh di sekitar selokan depan warteg barokah. Ciri-ciri ada gantungan kunci anime.',
    location: 'Jalan Palakali, Beji',
    budget: 20000,
    requesterName: 'Siti Aminah'
  },
  {
    title: 'Titip Fotokopi Modul',
    description: 'Tolong fotokopi modul di SNIPER, antar ke depan gerbang masuk UI yang kecil.',
    location: 'Kukusan Kelurahan (Kukel)',
    budget: 7000,
    requesterName: 'Rian CS'
  },
  {
    title: 'Bantu Pindahan Lemari',
    description: 'Butuh 1 orang buat bantu angkat lemari baju ke mobil pick-up.',
    location: 'Gang Haji Kodja',
    budget: 25000,
    requesterName: 'Ibu Kos Maya'
  }
];

// 3. Fungsi Eksekusi
const importData = async () => {
  try {
    // Koneksi ke DB
    await mongoose.connect(process.env.MONGO_URI);

    // Bersihkan DB dulu (biar gak double)
    await Task.deleteMany();
    console.log('🗑️  Data lama dihapus...');

    // Masukkan data baru
    await Task.insertMany(tasks);
    console.log('✅ Data simulasi Kukusan-Go berhasil masuk!');

    process.exit();
  } catch (error) {
    console.error(`❌ Error Seeder: ${error.message}`);
    process.exit(1);
  }
};

importData();