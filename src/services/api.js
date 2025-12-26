import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const apiClient = axios.create({
  baseURL: API_URL,
});

// Request Interceptor: Injects Auth and Tenant Headers
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt_token');


  // 1. Authorization Header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }


  return config;
});

export default apiClient;
