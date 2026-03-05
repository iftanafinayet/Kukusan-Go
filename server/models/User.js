const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Masukkan nama lengkap']
  },
  email: {
    type: String,
    required: [true, 'Masukkan email UI atau email aktif'],
    unique: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email tidak valid']
  },
  password: {
    type: String,
    required: [true, 'Masukkan password'],
    minlength: 6,
    select: false // Agar password tidak ikut terambil saat query biasa
  },
  role: {
    type: String,
    enum: ['mahasiswa', 'warga'],
    default: 'mahasiswa'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Enkripsi password sebelum simpan ke DB (Hashing)
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method untuk membuat JWT Token
UserSchema.methods.getSignedJwtToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Method untuk cek password saat login
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);