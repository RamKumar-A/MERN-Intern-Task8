import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import AllTasks from './pages/AllTasks';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Dashboard from './pages/Dashboard';
import MyCalendar from './pages/MyCalendar';
import MyDayTasks from './pages/MyDayTasks';
import ProtectedRoute from './pages/Auth/ProtectedRoute';
import TaskProvider from './context/TaskContext';
import { UserProvider } from './context/UserContext';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          element={
            <ProtectedRoute>
              <UserProvider>
                <TaskProvider>
                  <AppLayout />
                </TaskProvider>
              </UserProvider>
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="/my-day-task" element={<MyDayTasks />} />
          <Route path="/all-tasks" element={<AllTasks />} />
          <Route path="/my-calendar" element={<MyCalendar />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
