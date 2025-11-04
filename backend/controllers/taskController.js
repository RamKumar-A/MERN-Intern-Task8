const Task = require('../models/taskModel.js');

const getAllTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  // Get today's date range (start and end of the day)
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  const todayTasks = await Task.find({
    user: req.user._id,
    dueDate: { $gte: startOfDay, $lte: endOfDay },
  });

  // Status summary counts
  const allTasks = await Task.countDocuments({ user: req.user._id });

  const pendingTasks = await Task.countDocuments({
    isCompleted: false,
    user: req.user._id,
  });

  const completedTasks = await Task.countDocuments({
    isCompleted: true,
    user: req.user._id,
  });

  res.status(200).json({
    status: 'success',
    data: tasks,
    todayTasks,
    statusSummary: {
      todayTasks: todayTasks.length,
      allTasks,
      completedTasks,
      pendingTasks,
    },
  });
};

const addTask = async (req, res) => {
  const data = { ...req.body, user: req.user._id };
  const task = await Task.create(data);
  res.status(201).json({
    status: 'success',
    data: task,
  });
};

const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    {
      _id: req.params.id,
      user: req.user._id,
    },
    req.body,
    {
      new: true,
    }
  );
  const updatedTask = await task.save();
  res.status(200).json({
    status: 'success',
    data: updatedTask,
  });
};

const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete({ _id: req.params.id, user: req.user._id });
  res.status(204).json({ status: 'success' });
};

const getDashboardData = async (req, res) => {
  const totalTasks = await Task.countDocuments({ user: req.user._id });
  const pendingTasks = await Task.countDocuments({
    isCompleted: false,
    user: req.user._id,
  });
  const completedTasks = await Task.countDocuments({
    isCompleted: true,
    user: req.user._id,
  });
  const overdueTasks = await Task.countDocuments({
    isCompleted: { $ne: true },
    dueDate: { $lt: new Date() },
    user: req.user._id,
  });

  // Ensure all possible statuses are included
  const taskStatuses = ['Pending', 'Completed'];
  const taskDistributedRaw = await Task.aggregate([
    {
      $group: {
        _id: '$isCompleted',
        count: { $sum: 1 },
      },
    },
  ]);
  const taskDistribution = taskStatuses.reduce((acc, status) => {
    const formattedKey = status.replace(/\s+/g, ''); //remove spaces for response keys
    acc[formattedKey] =
      taskDistributedRaw.find(
        (item) =>
          (status === 'Pending' && item._id === false) ||
          (status === 'Completed' && item._id === true)
      )?.count || 0;
    return acc;
  }, {});
  taskDistribution['All'] = totalTasks; //Add total count to taskDistribution

  // Ensure all priority levels are included
  const taskPriorities = ['Low', 'Medium', 'High'];

  const taskPriorityLevelsRaw = await Task.aggregate([
    {
      $group: {
        _id: '$priority',
        count: { $sum: 1 },
      },
    },
  ]);
  const taskPriorityLevels = taskPriorities.reduce((acc, priority) => {
    acc[priority] =
      taskPriorityLevelsRaw.find((item) => item._id === priority)?.count || 0;
    return acc;
  }, {});

  // Fetch recent 10 tasks
  const recentTasks = await Task.find()
    .sort({ createdAt: -1 })
    .limit(10)
    .select('title status priority dueDate createdAt');

  res.status(200).json({
    status: 'success',
    statistics: {
      totalTasks,
      pendingTasks,
      completedTasks,
      overdueTasks,
    },
    charts: {
      taskDistribution,
      taskPriorityLevels,
    },
    recentTasks,
  });
};

module.exports = {
  getAllTasks,
  addTask,
  updateTask,
  deleteTask,
  getDashboardData,
};
