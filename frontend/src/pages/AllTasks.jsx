import TaskCard from '../components/TaskCard';
import { useTask } from '../hooks/useTask';
import TaskLayout from '../layouts/TaskLayout';
import EmptyTaskPage from './EmptyTaskPage';

function AllTasks() {
  const { taskData } = useTask();
  return (
    <TaskLayout title="All Tasks">
      {taskData?.data?.length === 0 ? (
        <EmptyTaskPage />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3">
          {taskData?.data?.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      )}
    </TaskLayout>
  );
}

export default AllTasks;
