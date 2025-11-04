const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.SchemaTypes.ObjectId,
    ref: 'User',
    required: [true, 'user is required'],
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  priority: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Low',
  },
  dueDate: { type: Date },
  reminder: { type: Date },
  reminderEnabled: { type: Boolean, default: false },
  isReminded: {
    type: Boolean,
    default: false, // ⬅️ new field
  },
  isCompleted: { type: Boolean, default: false },
  list: { type: String },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
