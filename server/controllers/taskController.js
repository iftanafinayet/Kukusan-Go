const Task = require('../models/Task');

// @desc    Ambil semua tugas (Open & Completed) untuk HomeFeed
// @route   GET /api/tasks
exports.getTasks = async (req, res) => {
  try {
    // Menampilkan tugas yang tersedia dan yang sudah selesai (agar review muncul)
    const tasks = await Task.find({ 
      status: { $in: ['open', 'completed'] } 
    }).sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Ambil data performa (Aktif & History) untuk Profile Nayet
// @route   GET /api/tasks/my-performance
exports.getUserPerformance = async (req, res) => {
  try {
    // Mencari tugas berdasarkan field 'performer' sesuai Model Task.js terbaru
    const activeTasks = await Task.find({ 
      performer: req.user.id, 
      status: 'taken' 
    }).sort('-createdAt');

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

// @desc    Buat tugas baru
// @route   POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, location, budget, imageUrl } = req.body;

    const task = await Task.create({
      title,
      description,
      location,
      budget: Number(budget),
      user: req.user.id,
      requesterName: req.user.name,
      imageUrl: imageUrl || ""
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update Status / Ambil Tugas
// @route   PUT /api/tasks/:id
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    let task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ success: false, error: 'Tugas tidak ditemukan' });

    // LOGIKA BARU: Cek apakah pengambil adalah pembuat tugas
    if (status === 'taken') {
      if (task.user.toString() === req.user.id) {
        return res.status(400).json({ 
          success: false, 
          error: 'Masa ambil tugas sendiri? Kasih warga lain aja ya! 🛵' 
        });
      }
      task.status = 'taken';
      task.performer = req.user.id; 
    } else {
      task.status = status;
    }

    await task.save();
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Submit Review & Selesaikan Tugas
// @route   PUT /api/tasks/:id/review
exports.submitReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ success: false, error: 'Tugas tidak ditemukan' });

    // Hanya pembuat tugas yang bisa kasih review
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Bukan wewenang Anda' });
    }

    task.review = {
      rating: Number(rating),
      comment: comment,
      createdAt: Date.now()
    };
    task.status = 'completed';

    await task.save();
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Ambil detail satu tugas
// @route   GET /api/tasks/:id
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: 'Tugas tidak ditemukan' });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: 'ID tidak valid' });
  }
};

// @desc    Hapus tugas
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Gagal hapus' });
  }
};

// @desc    Ambil tugas yang dibuat atau diambil oleh user
// @route   GET /api/tasks/my-tasks?type=created|taken
exports.getMyTasks = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type === 'taken'
      ? { performer: req.user.id }
      : { user: req.user.id };
    const tasks = await Task.find(filter).sort('-createdAt');
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};