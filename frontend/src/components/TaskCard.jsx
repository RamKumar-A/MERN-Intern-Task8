import {
  HiCheck,
  HiEllipsisVertical,
  HiTrash,
  HiPencil,
} from 'react-icons/hi2';
import IconButton from './IconButton';
import Modal from './Modal';
import CreateTaskForm from '../pages/CreateTaskForm';
import { useToggle } from '../hooks/useToggle';

function TaskCard({ task, isToday }) {
  const modalActions = useToggle();

  const {
    isCompleted = false,
    priority = 'Low',
    title = 'Untitled Task',
    description = '',
    createdAt,
    dueDate,
  } = task || {};

  // Format dates safely
  const formatDate = (date) => {
    if (!date) return '—';
    const d = new Date(date);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  // Priority color styles
  const priorityStyles = {
    High: 'border-red-300 bg-red-100 text-red-600',
    Medium: 'border-amber-300 bg-amber-100 text-amber-600',
    Low: 'border-green-300 bg-green-100 text-green-600',
  };

  return (
    <>
      <div
        className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 ease-in-out 
          bg-white hover:shadow-md hover:-translate-y-0.5 cursor-pointer
          ${isCompleted ? 'border-lime-300 bg-lime-50' : 'border-gray-100'}`}
        onClick={modalActions.onOpen}
      >
        {/* Header Section */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span
              className={`px-3 py-0.5 rounded-md capitalize ${
                isCompleted
                  ? 'bg-lime-100 text-lime-700 border border-lime-300'
                  : 'bg-purple-100 text-purple-700 border border-purple-300'
              }`}
            >
              {isCompleted ? 'Completed' : 'Pending'}
            </span>

            <span
              className={`px-3 py-0.5 rounded-md border ${priorityStyles[priority]}`}
            >
              {priority} Priority
            </span>
          </div>

          {/* Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <IconButton
              title="Mark Complete"
              bgColor="hover:bg-lime-200 bg-lime-100"
              color="text-lime-700"
              borderColor="border-lime-300"
            >
              <HiCheck />
            </IconButton>
            <IconButton
              title="Edit Task"
              bgColor="hover:bg-blue-200 bg-blue-100"
              color="text-blue-700"
            >
              <HiPencil />
            </IconButton>
            <IconButton
              title="Delete Task"
              bgColor="hover:bg-red-200 bg-red-100"
              color="text-red-700"
            >
              <HiTrash />
            </IconButton>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <IconButton>
              <HiEllipsisVertical />
            </IconButton>
          </div>
        </div>

        {/* Task Info */}
        <div className="space-y-1 mb-3">
          <h3
            className={`font-semibold ${
              isCompleted ? 'line-through text-gray-400' : 'text-gray-800'
            }`}
          >
            {title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
        </div>

        {/* Dates */}
        <div className="flex justify-between text-sm text-gray-500">
          <div>
            <p className="font-medium text-gray-700">{formatDate(createdAt)}</p>
            <p className="text-xs">Created</p>
          </div>
          <div className="text-right">
            <p className="font-medium text-gray-700">{formatDate(dueDate)}</p>
            <p className="text-xs">Due</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal
        title="Update Task"
        isOpen={modalActions.isOpen}
        onClose={modalActions.onClose}
      >
        <CreateTaskForm
          task={{ ...task, startDate: task?.createdAt }}
          isToday={isToday}
          onClose={modalActions.onClose}
        />
      </Modal>
    </>
  );
}

export default TaskCard;
