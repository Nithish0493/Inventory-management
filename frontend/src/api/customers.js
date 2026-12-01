import api from './axios';

// Get all customers or search customers
export const getCustomers = async (params = {}) => {

    const queryParams = {
        limit: 100,
        offset: 0
    };

    // Send q only when the search box has a value
    if (params.q && params.q.trim() !== '') {
        queryParams.q = params.q.trim();
    }

    const response = await api.get('/customers', {
        params: queryParams
    });

    return response.data;
};

// Get one customer
export const getCustomer = async (customerId) => {
    const response = await api.get(`/customers/${customerId}`);

    return response.data;
};

// Create customer
export const createCustomer = async (customerData) => {
    const response = await api.post('/customers', customerData);

    return response.data;
};

// Update customer
export const updateCustomer = async (customerId, customerData) => {
    const response = await api.patch(
        `/customers/${customerId}`,
        customerData
    );

    return response.data;
};