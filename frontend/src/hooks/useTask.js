import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

export function useTask() {
  const context = useContext(TaskContext);
  if (context === undefined)
    throw new Error('Task Context used outside the provider');
  return context;
}
