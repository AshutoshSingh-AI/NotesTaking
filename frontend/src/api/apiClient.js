import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_ROOT || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach JWT token to every request if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('my_notes_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
