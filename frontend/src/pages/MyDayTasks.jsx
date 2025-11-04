import TaskCard from '../components/TaskCard';
import { useTask } from '../hooks/useTask';
import TaskLayout from '../layouts/TaskLayout';
import EmptyTaskPage from './EmptyTaskPage';

function MyDayTasks() {
  const { taskData } = useTask();
  return (
    <TaskLayout title="My Day" isToday>
      {taskData?.todayTasks?.length === 0 ? (
        <EmptyTaskPage />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3">
          {taskData?.todayTasks?.map((task) => (
            <TaskCard key={task?._id} task={task} isToday />
          ))}
        </div>
      )}
    </TaskLayout>
  );
}

export default MyDayTasks;
