import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ReminderHandler from '../components/ReminderHandler';
import { useTask } from '../hooks/useTask';

function AppLayout() {
  const { taskData } = useTask();
  return (
    <>
      <ReminderHandler tasks={taskData?.data} />
      <div className="grid h-screen overflow-auto w-full grid-cols-1 lg:grid-cols-[250px_1fr] bg-blue-600 lg:p-4 p-2.5 gap-4 font-display ">
        <aside className="bg-white rounded-xl max-lg:hidden">
          <Sidebar />
        </aside>
        <main className="overflow-auto md:px-3">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default AppLayout;
