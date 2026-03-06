const { truncates } = require('bcryptjs');
const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Tolong isi judul tugasnya ya'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Jangan lupa deskripsinya biar jelas']
  },
  location: {
    type: String,
    required: [true, 'Lokasi di Kukusan mana? (Contoh: Gang H. Amat / Kukusan Teknik)']
  },
  budget: {
    type: Number,
    required: [true, 'Berapa upahnya?']
  },
  status: {
    type: String,
    enum: ['open', 'taken', 'completed'],
    default: 'open'
  },
  requesterName: {
    type: String,
    required: true
  },
  taskerName: {
    type: String,
    required: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  tasker: {
    type: mongoose.Schema.ObjectId,
    ref: 'User' // ID user yang mengambil tugas
  },
  imageUrl: { type: String },
  review: {
    rating: { type: Number, min: 1, max: 5},
    comment: { type: String },
    createdAt: { type: Date }
  }
});

module.exports = mongoose.model('Task', TaskSchema);