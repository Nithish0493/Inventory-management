import api from './axios';

// Get latest stock history
export const getStockHistory = async () => {
    const response = await api.get('/stock-history');
    return response.data;
};

// Get latest price history
export const getPriceHistory = async () => {
    const response = await api.get('/price-history');
    return response.data;
};

// Get latest customer history
export const getCustomerHistory = async () => {
    const response = await api.get('/customer-history');
    return response.data;
};

// Get latest user history
export const getUserHistory = async () => {
    const response = await api.get('/user-history');
    return response.data;
};