import axiosInstance from './axiosInstance';

const taskApi = {
  getDashboardData: async () => {
    const res = await axiosInstance.get('/task/dashboard-data');
    return res.data;
  },
  getTasks: async () => {
    const res = await axiosInstance.get('/task');
    return res.data;
  },
  createTask: async (task) => {
    const res = await axiosInstance.post('/task', { ...task });
    return res.data;
  },
  updateTask: async (id, data) => {
    const res = await axiosInstance.put(`/task/${id}`, { ...data });
    return res.data;
  },
  deleteTask: async (id) => {
    const res = await axiosInstance.delete(`/task/${id}`);
    return res.data;
  },
};

export default taskApi;
