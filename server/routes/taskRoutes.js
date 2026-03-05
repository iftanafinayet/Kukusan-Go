const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { 
  getTasks, 
  createTask, 
  getTaskById, 
  updateTaskStatus, 
  deleteTask, 
  getMyTasks 
} = require('../controllers/taskController');

// DAFTAR RUTE
router.get('/', getTasks);
router.get('/my-tasks', protect, getMyTasks); // Wajib di atas /:id
router.get('/:id', getTaskById);
router.post('/', protect, upload.single('image'), createTask);
router.put('/:id', protect, updateTaskStatus);
router.delete('/:id', protect, deleteTask);

module.exports = router;