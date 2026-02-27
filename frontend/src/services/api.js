import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    headers: { 'Content-Type': 'application/json' },
});

// Adjunta el token JWT en cada petición si existe
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('datavet_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Si el servidor responde 401 → limpia sesión y redirige a login
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('datavet_token');
            localStorage.removeItem('datavet_user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
