import axios from 'axios';

const API_BASE = 'http://localhost:5037';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const doctorApi = {
  getAll: () => api.get('/api/Doctors'),
  getById: (id) => api.get(`/api/Doctors/${id}`),
  create: (data) => api.post('/api/Doctors', data),
  update: (id, data) => api.put(`/api/Doctors/${id}`, data),
  delete: (id) => api.delete(`/api/Doctors/${id}`),
};

export const patientApi = {
  getAll: () => api.get('/api/Patients'),
  getById: (id) => api.get(`/api/Patients/${id}`),
  create: (data) => api.post('/api/Patients', data),
  update: (id, data) => api.put(`/api/Patients/${id}`, data),
  delete: (id) => api.delete(`/api/Patients/${id}`),
};

export const roomApi = {
  getAll: () => api.get('/api/Rooms'),
  getById: (id) => api.get(`/api/Rooms/${id}`),
  create: (data) => api.post('/api/Rooms', data),
  update: (id, data) => api.put(`/api/Rooms/${id}`, data),
  delete: (id) => api.delete(`/api/Rooms/${id}`),
};

export const appointmentApi = {
  getAll: () => api.get('/api/Appointments'),
  getById: (id) => api.get(`/api/Appointments/${id}`),
  create: (data) => api.post('/api/Appointments', data),
  update: (id, data) => api.put(`/api/Appointments/${id}`, data),
  delete: (id) => api.delete(`/api/Appointments/${id}`),
};

export default api;