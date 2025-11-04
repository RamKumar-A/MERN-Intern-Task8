import { useState } from 'react';
import Calendar from '../components/Calendar';
import Modal from '../components/Modal';
import { useTask } from '../hooks/useTask';
import { useToggle } from '../hooks/useToggle';
import CreateTaskForm from './CreateTaskForm';

function MyCalendar() {
  const { taskData } = useTask();
  const modalActions = useToggle();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleEventClick = (tasks, info) => {
    const clickedTask = tasks.find((task) => task._id === info.event.id);
    setSelectedTask(clickedTask);
    setSelectedDate(null); // Reset date
    modalActions.onOpen();
  };
  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr); // Save the clicked date (YYYY-MM-DD format)
    setSelectedTask(null); // Reset previous task
    modalActions.onOpen();
  };

  return (
    <div className="p-2 sm:p-4 bg-white rounded-2xl overflow-hidden">
      <div className="w-full overflow-x-auto">
        <Calendar
          tasks={taskData?.data || []}
          handleDateClick={handleDateClick}
          handleEventClick={handleEventClick}
        />
      </div>
      <Modal
        title={selectedTask ? 'Edit Task' : 'Add Task'}
        isOpen={modalActions.isOpen}
        onClose={modalActions.onClose}
      >
        <CreateTaskForm
          task={selectedTask}
          selectedDate={selectedDate}
          onClose={modalActions.onClose}
        />
      </Modal>
    </div>
  );
}

export default MyCalendar;
