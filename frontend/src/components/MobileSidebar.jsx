import { NavLink } from 'react-router-dom';
import { useTask } from '../hooks/useTask';
import Drawer from './Drawer';
import User from './User';
import { MdOutlineDashboard } from 'react-icons/md';
import { HiArrowRight, HiOutlineCalendarDays } from 'react-icons/hi2';
import { FaTasks } from 'react-icons/fa';
import IconButton from './IconButton';

function MobileSidebar({ onClose, isOpen }) {
  const { taskData } = useTask();

  const data = [
    {
      to: '/',
      text: 'Dashboard',
      icons: <MdOutlineDashboard />,
    },
    {
      to: '/my-day-task',
      text: 'My Day',
      taskLength: taskData?.statusSummary?.todayTasks || 0,
      icons: <HiOutlineCalendarDays />,
    },
    {
      to: '/my-calendar',
      text: 'My Calendar',
      icons: <HiOutlineCalendarDays />,
    },
    {
      to: '/all-tasks',
      text: 'All Tasks',
      taskLength: taskData?.statusSummary?.allTasks,
      icons: <FaTasks />,
    },
  ];
  return (
    <Drawer isOpen={isOpen} onClose={onClose}>
      <aside className="h-full w-full bg-white rounded-e-2xl shadow-sm border border-blue-100 flex flex-col overflow-y-auto transition-all">
        <div className="flex items-center justify-end p-3">
          <IconButton onClick={onClose}>
            <HiArrowRight size={20} />
          </IconButton>
        </div>
        {/* User section */}
        <div className="p-4 border-b border-blue-100">
          <User />
        </div>

        {/* Navigation links */}
        <ul className="flex flex-col gap-1 p-2">
          {data.map((item) => (
            <ListItem key={item.text} item={item} />
          ))}
        </ul>
      </aside>
    </Drawer>
  );
}

function ListItem({ item }) {
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `flex items-center justify-between gap-3 px-3 py-2 rounded-xl transition-all duration-200 
        ${
          isActive
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
        }`
      }
    >
      <div className="flex items-center gap-3 flex-1">
        <div
          className={`p-2 rounded-full text-lg flex items-center justify-center transition-colors duration-200 ${
            item.iconColor ||
            'bg-blue-100 text-blue-700 group-hover:bg-blue-200 group-hover:text-blue-900'
          }`}
        >
          {item.icons}
        </div>
        <span className="font-medium text-sm">{item.text}</span>
      </div>

      {item.taskLength && (
        <span
          className={`text-xs font-semibold rounded-full px-2 py-0.5 ${
            item.taskLength > 0
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-600'
          }`}
        >
          {item.taskLength}
        </span>
      )}
    </NavLink>
  );
}

export default MobileSidebar;
