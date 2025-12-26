import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
};

// Field API
export const fieldAPI = {
  getAll: (params) => api.get('/fields/getAllFields', { params }),
  getOne: (fieldId) => api.get(`/fields/getOneField/${fieldId}`),
  create: (formData) => api.post('/fields/createField', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (fieldId, formData) => api.put(`/fields/editField/${fieldId}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (fieldId) => api.delete(`/fields/deleteField/${fieldId}`),
  addReview: (fieldId, data) => api.post(`/fields/addReview/${fieldId}`, data),
};

// Booking API
export const bookingAPI = {
  getAll: (params) => api.get('/booking/getAllBookings', { params }),
  getMyBookings: (params) => api.get('/booking/getMyBookings', { params }),
  create: (fieldId, data) => api.post(`/booking/createBooking/${fieldId}`, data),
  cancel: (bookingId) => api.patch(`/booking/cancelMyBooking/${bookingId}`),
  updateStatus: (bookingId, status) => api.patch(`/booking/updateStatus/${bookingId}`, { status }),
  delete: (bookingId) => api.delete(`/booking/deleteBooking/${bookingId}`),
  getStats: (params) => api.get('/booking/getBookingStats', { params }),
};

// User API
export const userAPI = {
  getAll: (params) => api.get('/users/getAll', { params }),
  getMe: () => api.get('/users/getMe'),
  getOne: (userId) => api.get(`/users/getOneUser/${userId}`),
  create: (data) => api.post('/users/create', data),
  updateMe: (data) => api.put('/users/editMe', data),
  update: (userId, data) => api.put(`/users/editUser/${userId}`, data),
  deleteMe: () => api.delete('/users/deleteMe'),
  delete: (userId) => api.delete(`/users/deleteUser/${userId}`),
  changePassword: (data) => api.patch('/users/changePassword', data),
};

export default api;

