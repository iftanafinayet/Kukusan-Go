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

// 2. Buat tugas baru + Upload Cloudinary
exports.createTask = async (req, res) => {
  try {
    let imageUrl = '';
    if (req.file) {
      const fileBase64 = req.file.buffer.toString('base64');
      const fileUri = `data:${req.file.mimetype};base64,${fileBase64}`;
      const uploadResponse = await cloudinary.uploader.upload(fileUri, {
        folder: 'kukusan-go-tasks'
      });
      imageUrl = uploadResponse.secure_url;
    }

    const task = await Task.create({
      ...req.body,
      budget: Number(req.body.budget),
      imageUrl: imageUrl,
      user: req.user.id,
      requesterName: req.user.name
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

// 4. Update status (Ambil tugas)
exports.updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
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

// 6. Hapus tugas
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Gagal hapus' });
  }
};