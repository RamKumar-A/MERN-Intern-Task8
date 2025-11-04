import axiosInstance from './axiosInstance';

const authApi = {
  login: async (email, password) => {
    const res = await axiosInstance.post('/user/login', { email, password });
    return res.data;
  },
  getUser: async () => {
    const res = await axiosInstance.get('/user/me');
    return res.data;
  },
  signup: async (data) => {
    const res = await axiosInstance.post('/user/signup', { ...data });
    return res.data;
  },
};

export default authApi;
