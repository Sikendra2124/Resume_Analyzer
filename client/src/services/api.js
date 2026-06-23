import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const authMessageRoutes = [
            '/auth/login',
            '/auth/forgot-password',
            '/auth/reset-password',
            '/auth/change-password',
        ];
        const shouldKeepMessage = authMessageRoutes.some((route) =>
            error.config?.url?.startsWith(route)
        );

        if (error.response?.status === 401 && !shouldKeepMessage) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
