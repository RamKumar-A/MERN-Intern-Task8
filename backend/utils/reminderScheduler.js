const Task = require('../models/taskModel.js');

const sendMail = require('./email.js');

async function checkReminders() {
  const now = new Date();

  // Find tasks with reminderEnabled = true and not reminded yet

  const tasks = await Task.find({
    reminderEnabled: true,
    isReminded: false,
    reminder: { $lte: now },
  }).populate('user', 'email name');

  for (const task of tasks) {
    if (!task.user?.email) continue;

    // Send the reminder email
    await sendMail(
      task.user.email,
      `Reminder: ${task.title}`,
      `Hi ${task.user.name || ''},\n\nJust a quick reminder for your task: "${
        task.title
      }".\n\nDescription: ${
        task.description || 'No description'
      }\n\nDue: ${new Date(task.dueDate).toLocaleString()}\n\n- Task Manager`
    );
    task.isReminded = true;
    await task.save();
  }

  console.log(`Checked reminder at ${now.toLocaleString()}`);
}

module.exports = checkReminders;
