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
  getMyTasks,
  submitReview,
  getUserPerformance // Pastikan nama ini sama dengan di controller
} = require('../controllers/taskController');

// --- RUTE GET ---
router.get('/', getTasks);
router.get('/my-tasks', protect, getMyTasks);
router.get('/my-performance', protect, getUserPerformance); // Rute untuk Profile
router.get('/:id', getTaskById);

// --- RUTE POST/PUT/DELETE ---
router.post('/', protect, upload.single('image'), createTask);
router.put('/:id', protect, updateTaskStatus);
router.put('/:id/review', protect, submitReview); 
router.delete('/:id', protect, deleteTask);

module.exports = router;