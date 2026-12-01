
import api from './axios';

let initializationPromise = null;

export const loginUser = async (login_id, password) => {
    const response = await api.post('/auth/login', {
        login_id,
        password
    });

    return response.data;
};

export const refreshToken = async () => {
    const response = await api.post('/auth/refresh');
    return response.data;
};

export const logoutUser = async () => {
    const response = await api.post('/auth/logout');
    return response.data;
};

// Check whether the user has a valid refresh-token session.
export const initializeAuth = () => {
    if (!initializationPromise) {
        initializationPromise = refreshToken();
    }

    return initializationPromise;
};
