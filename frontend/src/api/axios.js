
import axios from 'axios';
import { getAccessToken, setAccessToken, clearAccessToken } from './token';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add access token to every API request.
api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Share one refresh request when multiple API requests get 401.
let refreshPromise = null;

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;
        const requestUrl = originalRequest?.url || '';

        // Do not try refreshing for login, refresh, or logout requests.
        const isAuthRequest =
            requestUrl.includes('/auth/login') ||
            requestUrl.includes('/auth/refresh') ||
            requestUrl.includes('/auth/logout');

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            isAuthRequest
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            if (!refreshPromise) {
                refreshPromise = api.post('/auth/refresh')
                    .then((response) => {
                        const newToken = response.data.access_token;
                        setAccessToken(newToken);
                        return newToken;
                    })
                    .finally(() => {
                        refreshPromise = null;
                    });
            }

            const newToken = await refreshPromise;

            originalRequest.headers.Authorization = `Bearer ${newToken}`;

            // Retry the original request with the new access token.
            return api(originalRequest);

        } catch (refreshError) {
            clearAccessToken();

            // Tell App.jsx that the session has expired.
            window.dispatchEvent(new Event('auth:expired'));

            return Promise.reject(refreshError);
        }
    }
);

export default api;
