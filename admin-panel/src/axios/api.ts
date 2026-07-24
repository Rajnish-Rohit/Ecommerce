import axios from 'axios';

const api = axios.create({
  baseURL: 'https://nexorabackend-tau.vercel.app/api/v1',
  withCredentials: true,
});

export default api;
