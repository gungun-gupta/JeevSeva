import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Connects to our backend
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to append JWT token
api.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
