// ReminderHandler.jsx
import { useEffect } from 'react';
import { useTask } from '../hooks/useTask';

function ReminderHandler({ tasks }) {
  const { updateTask } = useTask();

  useEffect(() => {
    if (!('Notification' in window)) return;
    Notification.requestPermission();

    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach(async (task) => {
        if (
          task.reminderEnabled &&
          task.reminder &&
          !task.isReminded &&
          new Date(task.reminder) <= now
        ) {
          // Trigger notification
          new Notification('Task Reminder ⏰', {
            body: `${task.title} is due now!`,
          });

          // Mark as reminded in DB
          await updateTask(task._id, { isReminded: true });
        }
      });
    }, 15000); // check every 15s

    return () => clearInterval(interval);
  }, [tasks, updateTask]);

  return null;
}

export default ReminderHandler;
