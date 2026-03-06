const Task = require('../models/Task');
const cloudinary = require('cloudinary').v2;

// 1. Ambil semua tugas 'open'
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ status: 'open' }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

exports.getUserProfileData = async (req, res) => {
  try {
    // Tugas yang diambil oleh user ini
    const activeTasks = await Task.find({ 
      performer: req.user.id, 
      status: 'taken' 
    });

    // Riwayat tugas yang sudah diselesaikan oleh user ini
    const historyTasks = await Task.find({ 
      performer: req.user.id, 
      status: 'completed' 
    });

    res.status(200).json({
      success: true,
      data: { activeTasks, historyTasks }
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// 2. Buat tugas baru + Upload Cloudinary
exports.createTask = async (req, res) => {
  try {
    const { title, description, location, budget } = req.body;

    const task = await Task.create({
      title,
      description,
      location,
      budget: Number(budget), // Pastikan diconvert ke Number!
      user: req.user.id,
      requesterName: req.user.name,
      imageUrl: req.body.imageUrl || ""
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// 3. Ambil detail satu tugas
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: 'Tugas tidak ditemukan' });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: 'ID tidak valid' });
  }
};

// 4. Update Task
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    // Cari tugasnya
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false });

    // FIX: Jika status berubah jadi 'taken', simpan ID si pengambil (req.user.id)
    if (status === 'taken') {
      task.status = 'taken';
      task.performer = req.user.id; //
    } else {
      task.status = status;
    }

    await task.save();
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// 5. Ambil tugas milik user sendiri (Ini yang tadi bikin error)
exports.getMyTasks = async (req, res) => {
  try {
    const { type } = req.query;
    let query = type === 'created' ? { user: req.user.id } : { tasker: req.user.id };
    const tasks = await Task.find(query).sort('-createdAt');
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.submitReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, error: 'Tugas tidak ditemukan' });
    }

    // Grounding Check: Hanya pembuat tugas yang bisa kasih review
    // task.user adalah ID pembuat tugas dari MongoDB
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Bukan wewenang Anda' });
    }

    // Update data review dan status
    task.review = {
      rating: Number(rating),
      comment: comment,
      createdAt: Date.now()
    };
    task.status = 'completed';

    await task.save();
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    // Jika error masuk sini, status 400 akan dikirim
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Ambil data performa tugas (aktif & history) untuk Profile
// @route   GET /api/tasks/my-performance
exports.getUserPerformance = async (req, res) => {
  try {
    // Tugas yang sedang dikerjakan user ini
    const activeTasks = await Task.find({ 
      performer: req.user.id, 
      status: 'taken' 
    }).sort('-createdAt');

    // Riwayat tugas yang sudah diselesaikan oleh user ini
    const historyTasks = await Task.find({ 
      performer: req.user.id, 
      status: 'completed' 
    }).sort('-createdAt');

    res.status(200).json({
      success: true,
      data: { activeTasks, historyTasks }
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};



// 6. Hapus tugas
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Gagal hapus' });
  }
};