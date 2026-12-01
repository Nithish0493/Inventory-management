import api from './axios';

// Get sales orders
export const getSaleOrders = async (params = {}) => {
    const response = await api.get('/sale-orders', {
        params: {
            limit: 100,
            offset: 0,
            ...params
        }
    });

    return response.data;
};

// Get one sales order with its items
export const getSaleOrder = async (saleId) => {
    const response = await api.get(`/sale-orders/${saleId}`);
    return response.data;
};

// Create sales order
export const createSaleOrder = async (orderData) => {
    const response = await api.post('/sale-orders', orderData);
    return response.data;
};

// Update sales order details
export const updateSaleOrder = async (saleId, orderData) => {
    const response = await api.patch(
        `/sale-orders/${saleId}`,
        orderData
    );

    return response.data;
};

// Update sales order items
export const updateSaleOrderItems = async (saleId, items) => {
    const response = await api.patch(
        `/sale-orders/${saleId}/items`,
        { items }
    );

    return response.data;
};

// Complete sale
export const completeSaleOrder = async (saleId) => {
    const response = await api.post(
        `/sale-orders/${saleId}/complete`
    );

    return response.data;
};