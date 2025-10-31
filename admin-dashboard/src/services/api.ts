import axios from 'axios';
import { useAuthStore } from '@/store/auth';

export const api = axios.create({
  baseURL: 'http://localhost:5000/api/admin',
  timeout: 15000
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers = config.headers ?? {};
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(err);
  }
);

export const adminAPI = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  stats: () => api.get('/stats/overview'),
  customers: () => api.get('/users'),
  devicesPending: () => api.get('/devices/pending'),
  approveDevice: (id: string) => api.post(`/devices/${id}/approve`),
  denyDevice: (id: string) => api.post(`/devices/${id}/deny`),
  transactions: (params?: Record<string, string | number>) => api.get('/transactions', { params }),
};


