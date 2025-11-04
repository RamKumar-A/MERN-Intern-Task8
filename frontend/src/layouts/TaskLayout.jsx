import { HiMenu } from 'react-icons/hi';
import { HiPlus } from 'react-icons/hi2';
import { MdFilterList } from 'react-icons/md';
import IconButton from '../components/IconButton';
import Modal from '../components/Modal';
import PriorityFilter from '../components/PriorityFilter';
import StatusFilter from '../components/StatusFilter';
import { useToggle } from '../hooks/useToggle';
import CreateTaskForm from '../pages/CreateTaskForm';
import MobileSidebar from '../components/MobileSidebar';

function TaskLayout({ title, children, isToday }) {
  const modalActions = useToggle();
  const toggleFilter = useToggle();
  const sidebar = useToggle();

  return (
    <div className="flex flex-col gap-4 w-full h-full relative">
      {/* Header */}

      <header className="flex items-center justify-between gap-3 px-4 py-3 bg-white backdrop-blur-sm border border-gray-100 shadow-sm rounded-2xl sticky top-0 z-20">
        {/* Left: Menu for mobile */}
        <div className="lg:hidden">
          <IconButton aria-label="Menu" onClick={sidebar.onOpen}>
            <HiMenu size={22} />
          </IconButton>
        </div>

        {/* Center: Page Title */}
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800 flex-1 text-center lg:text-left">
          {title}
        </h1>

        {!isToday && (
          <div className="lg:hidden">
            <IconButton aria-label="Filters" onClick={toggleFilter.toggle}>
              <MdFilterList size={20} />
            </IconButton>
          </div>
        )}

        {/* Right: Create button (desktop) */}
        <div className="hidden lg:flex items-center gap-5">
          {!isToday && (
            <IconButton onClick={toggleFilter.toggle}>
              <MdFilterList size={25} />
            </IconButton>
          )}
          <button
            onClick={modalActions.onOpen}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-xl font-medium transition-all duration-200 shadow-sm"
          >
            <HiPlus size={18} />
            <span>Create</span>
          </button>
        </div>
      </header>

      {/* Filters Bar */}
      {!isToday && (
        <div
          className={`${
            toggleFilter.isOpen ? 'flex' : 'hidden'
          } items-center justify-center md:justify-end transition-all duration-200`}
        >
          <section className="flex items-center justify-center md:justify-start max-md:w-fit gap-3 px-3 py-3 sm:px-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <StatusFilter />
            <PriorityFilter />
          </section>
        </div>
      )}

      {/* Content */}
      <main className="flex-1 py-2 overflow-y-auto relative w-full">
        {children}

        {/* Floating Create Button (mobile) */}
        <button
          onClick={modalActions.onOpen}
          className="lg:hidden fixed bottom-5 right-5 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 outline-2 outline-white"
          aria-label="Add Task"
        >
          <HiPlus size={22} />
        </button>
      </main>

      {/* Modal */}
      <Modal
        title="Add Task"
        isOpen={modalActions.isOpen}
        onClose={modalActions.onClose}
      >
        <CreateTaskForm isToday={isToday} onClose={modalActions.onClose} />
      </Modal>
      <MobileSidebar isOpen={sidebar.isOpen} onClose={sidebar.onClose} />
    </div>
  );
}

export default TaskLayout;
