const express = require('express');
const { protect } = require('../controllers/authController.js');
const {
  getAllTasks,
  addTask,
  updateTask,
  deleteTask,
  getDashboardData,
} = require('../controllers/taskController.js');

const router = express.Router();

router.use(protect);

router.route('/').get(getAllTasks).post(addTask);
router.route('/:id').put(updateTask).delete(deleteTask);
router.get('/dashboard-data', getDashboardData);

module.exports = router;
