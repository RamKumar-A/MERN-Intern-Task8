import { createContext, useEffect, useState } from 'react';
import taskApi from '../services/taskApi';

export const TaskContext = createContext();

function TaskProvider({ children }) {
  const [taskData, setTaskData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch tasks from backend
  async function getTasks() {
    setIsLoading(true);
    try {
      const response = await taskApi.getTasks();
      setTaskData(response || []); // Adjust if your API structure differs
    } catch (err) {
      console.error('Error fetching tasks:', err);
    } finally {
      setIsLoading(false);
    }
  }

  // Create task (then refetch)
  async function createTask(task) {
    try {
      setIsCreating(true);
      const response = await taskApi.createTask(task);
      if (response?.status === 'success') {
        await getTasks(); // Refetch after success
      }
    } catch (err) {
      console.error('Error creating task:', err);
    } finally {
      setIsCreating(false);
    }
  }

  // Update task (then refetch)
  async function updateTask(id, updatedData) {
    try {
      setIsUpdating(true);
      const response = await taskApi.updateTask(id, updatedData);
      if (response?.status === 'success') {
        await getTasks();
      }
      return response?.status === 'success' && 'success';
    } catch (err) {
      console.error('Error updating task:', err);
    } finally {
      setIsUpdating(false);
    }
  }

  // 🔹 Delete task (then refetch)
  async function deleteTask(id) {
    try {
      setIsDeleting(true);
      await taskApi.deleteTask(id);
      await getTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    } finally {
      setIsDeleting(false);
    }
  }

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <TaskContext.Provider
      value={{
        taskData,
        isLoading,
        getTasks,
        createTask,
        updateTask,
        deleteTask,
        isUpdating,
        isCreating,
        isDeleting,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;
