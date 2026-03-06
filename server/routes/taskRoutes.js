const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth'); // Pastikan path ke middleware benar
const upload = require('../middleware/upload');
const { 
  getTasks, 
  createTask, 
  getTaskById, 
  updateTaskStatus, 
  deleteTask, 
  getMyTasks,
  submitReview,
  getUserPerformance // <-- Pastikan ini di-import dari controller
} = require('../controllers/taskController');


// --- RUTE GET ---
router.get('/', getTasks);
router.get('/my-tasks', protect, getMyTasks); // Tetap di atas /:id
router.get('/my-performance', protect, getUserPerformance);
router.get('/:id', getTaskById);

// --- RUTE POST/PUT/DELETE ---
router.post('/', protect, upload.single('image'), createTask);
router.put('/:id', protect, updateTaskStatus);

// RUTE UNTUK REVIEW (Baru)
router.put('/:id/review', protect, submitReview); 

router.delete('/:id', protect, deleteTask);

module.exports = router;