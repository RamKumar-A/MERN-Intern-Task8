import { useEffect, useState } from 'react';
import { HiCheck, HiTrash } from 'react-icons/hi2';
import { LuTarget } from 'react-icons/lu';
import IconButton from '../components/IconButton';
import SelectDropdown from '../components/SelectDropdown';
import { useTask } from '../hooks/useTask';
import { useToggle } from '../hooks/useToggle';
import Modal from '../components/Modal';
import DeleteModal from '../components/DeleteModal';

const PRIORITY_DATA = [
  { value: 'High', label: 'High' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
];

function CreateTaskForm({ task, isToday, selectedDate, onClose }) {
  const deleteModal = useToggle();
  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    priority: '',
    dueDate: (isToday && new Date().toDateString()) || selectedDate || '',
    isCompleted: false,
    reminder: '',
    reminderEnabled: false,
  });

  const {
    isLoading,
    isUpdating,
    isCreating,
    isDeleting,
    createTask,
    updateTask,
    deleteTask,
  } = useTask();

  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setTaskData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || '',
        dueDate: task.dueDate
          ? new Date(task.dueDate).toISOString().split('T')[0]
          : '',
        reminder: task.reminder,
        reminderEnabled: task.reminderEnabled,
        isCompleted: task.isCompleted,
      });
    }
  }, [task]);

  function handleValueChange(key, value) {
    setTaskData((prev) => {
      let updatedTask = { ...prev, [key]: value };

      // When user updates the start date
      if (key === 'dueDate') {
        const start = new Date(value);

        // Set default reminder = 1 hour after start date/time
        const defaultReminder = new Date(start.getTime() + 60 * 60 * 1000);

        // Only assign default if reminder not manually set yet
        if (!prev.reminder) {
          updatedTask.reminder = defaultReminder.toISOString().slice(0, 16);
        }
      }

      return updatedTask;
    });
  }

  async function handleDelete(id) {
    await deleteTask(id);
    console.log('deleted');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!taskData.title.trim()) {
      return setError('Task title is required.');
    }

    if (!taskData.priority) {
      return setError('Please select a priority level.');
    }

    if (!taskData.dueDate && !isToday) {
      return setError('Please select a due date.');
    }

    if (task) {
      const resetReminded =
        !taskData.reminderEnabled || // reminder turned off
        !task.reminderEnabled || // was previously off
        task.reminder !== taskData.reminder; // reminder time changed

      await updateTask(task._id, {
        ...taskData,
        isCompleted: taskData.isCompleted,
        dueDate: new Date(taskData.dueDate).toISOString(),
        reminder: taskData.reminder
          ? new Date(taskData.reminder).toISOString()
          : null,
        reminderEnabled: taskData.reminderEnabled,
        ...(resetReminded && { isReminded: false }), // ⬅️ reset only when needed
      });
      onClose?.();
    } else {
      await createTask({
        ...taskData,
        dueDate: new Date(taskData.dueDate).toISOString(),
        reminder: taskData.reminder
          ? new Date(taskData.reminder).toISOString()
          : null,
        reminderEnabled: taskData.reminderEnabled,
        isReminded: false,
      });
      onClose?.();
    }
  }

  return (
    <>
      {/* Header Actions */}
      {task && (
        <div className="flex items-center justify-end gap-3 mb-3">
          {!isToday && (
            <IconButton
              bgColor="hover:bg-amber-200 bg-amber-100"
              color="text-amber-600"
              title="Mark as Today’s Task"
              onClick={() => {
                setTaskData((data) => ({
                  ...data,
                  dueDate: new Date(),
                }));
              }}
            >
              <LuTarget size={20} />
            </IconButton>
          )}
          <IconButton
            bgColor={
              taskData?.isCompleted
                ? 'hover:bg-lime-200 bg-lime-100'
                : 'bg-lime-50'
            }
            color={taskData?.isCompleted ? 'text-lime-700' : 'text-gray-400'}
            borderColor={
              taskData?.isCompleted
                ? ''
                : 'border-lime-300 hover:border-lime-400'
            }
            title="Mark Complete"
            onClick={() => {
              setTaskData((data) => ({
                ...data,
                isCompleted: !data.isCompleted,
              }));
            }}
          >
            <HiCheck size={20} />
          </IconButton>
          <IconButton
            bgColor="hover:bg-red-200 bg-red-100"
            color="text-red-600"
            title="Delete Task"
            onClick={deleteModal.onOpen}
          >
            <HiTrash size={20} />
          </IconButton>
        </div>
      )}
      <form
        className={`${
          isLoading ||
          isUpdating ||
          isCreating ||
          (isDeleting && 'pointer-events-none opacity-50')
        } space-y-6`}
        onSubmit={handleSubmit}
      >
        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block font-medium mb-1 text-gray-700"
          >
            Task Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g., Build TaskMaster App"
            className="form-input w-full"
            value={taskData.title}
            onChange={(e) => handleValueChange('title', e.target.value)}
          />
        </div>

        {/* Priority & Due Date */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Priority <span className="text-red-500">*</span>
            </label>
            <SelectDropdown
              options={PRIORITY_DATA}
              value={taskData.priority}
              onChange={(val) => handleValueChange('priority', val)}
              placeholder="Select Priority"
            />
          </div>
          <div>
            <label
              htmlFor="dueDate"
              className="block font-medium text-gray-700"
            >
              Due Date {!isToday && <span className="text-red-500">*</span>}
            </label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              className={`form-input w-full ${
                isToday ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              value={taskData.dueDate}
              disabled={isToday || selectedDate}
              onChange={(e) => handleValueChange('dueDate', e.target.value)}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block font-medium mb-1 text-gray-700"
          >
            Description
          </label>
          <textarea
            id="description"
            placeholder="Describe the task..."
            className="form-input w-full "
            rows={4}
            value={taskData.description}
            onChange={(e) => handleValueChange('description', e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="">
            <label
              htmlFor="reminder"
              className="block font-medium text-gray-700"
            >
              Reminder
            </label>
            <input
              id="reminder"
              name="reminder"
              type="datetime-local"
              className="form-input w-full"
              value={taskData.reminder}
              onChange={(e) => handleValueChange('reminder', e.target.value)}
            />
          </div>

          <div className="flex items-start gap-2 mt-2">
            <span className="font-medium text-gray-700">Enable Reminder</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={taskData.reminderEnabled}
                onChange={(e) =>
                  handleValueChange('reminderEnabled', e.target.checked)
                }
              />
              <div
                className="w-11 h-6 bg-gray-200 peer-focus:outline-none 
                 rounded-full peer 
                 peer-checked:after:translate-x-full 
                 peer-checked:after:border-white 
                 after:content-[''] after:absolute after:top-0.5 after:left-0.5 
                 after:bg-white after:border-gray-300 after:border 
                 after:rounded-full after:h-5 after:w-5 after:transition-all 
                 peer-checked:bg-blue-600"
              ></div>
            </label>
          </div>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 font-medium text-sm">{error}</p>}

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-white font-medium transition-all 
                     bg-blue-600 hover:bg-blue-700 active:scale-95 cursor-pointer"
            disabled={isUpdating || isCreating}
          >
            {task
              ? isUpdating
                ? 'Updating'
                : 'Update Task'
              : isCreating
              ? 'Creating'
              : 'Create Task'}
          </button>
        </div>
      </form>
      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        handler={handleDelete}
        id={task?._id}
      />
    </>
  );
}

export default CreateTaskForm;
