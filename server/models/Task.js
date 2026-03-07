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
  // Mengganti tasker menjadi performer agar sinkron dengan Profile & Controller
  performer: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    default: null
  },
  // User yang membuat tugas (pemohon)
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  imageUrl: { 
    type: String,
    default: "" 
  },
  review: {
    rating: { 
      type: Number, 
      min: 1, 
      max: 5
    },
    comment: { type: String },
    createdAt: { type: Date }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Virtual untuk mempermudah pemanggilan jika dibutuhkan di masa depan
TaskSchema.virtual('isCompleted').get(function() {
  return this.status === 'completed';
});

module.exports = mongoose.model('Task', TaskSchema);