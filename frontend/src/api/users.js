
import api from './axios';

// Get all users
export const getUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

// Get one user by UUID
export const getUser = async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
};

// Create a new user
export const createUser = async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
};

// Update an existing user
export const updateUser = async (userId, userData) => {
    const response = await api.patch(`/users/${userId}`, userData);
    return response.data;
};