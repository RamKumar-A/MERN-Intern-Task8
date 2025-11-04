const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/db.js');
const userRouter = require('./routes/userRoute.js');
const taskRouter = require('./routes/taskRoute.js');
const checkReminders = require('./utils/reminderScheduler.js');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/user', userRouter);
app.use('/api/task', taskRouter);

setInterval(checkReminders, 5 * 60 * 1000);

app.listen(PORT, (req, res) => {
  console.log(`Server running on http://localhost:${PORT}`);
});
