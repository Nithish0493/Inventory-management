import api from './axios';

// Get purchase orders
export const getPurchaseOrders = async (params = {}) => {
    const response = await api.get('/purchase-orders', {
        params: {
            limit: 100,
            offset: 0,
            ...params
        }
    });

    return response.data;
};

// Get one purchase order with its items
export const getPurchaseOrder = async (purchaseId) => {
    const response = await api.get(`/purchase-orders/${purchaseId}`);

    return response.data;
};

// Create purchase order
export const createPurchaseOrder = async (orderData) => {
    const response = await api.post('/purchase-orders', orderData);

    return response.data;
};

// Update supplier or order status
export const updatePurchaseOrder = async (purchaseId, orderData) => {
    const response = await api.patch(
        `/purchase-orders/${purchaseId}`,
        orderData
    );

    return response.data;
};

// Update purchase order items
export const updatePurchaseOrderItems = async (purchaseId, items) => {
    const response = await api.patch(
        `/purchase-orders/${purchaseId}/items`,
        { items }
    );

    return response.data;
};

// Receive goods
export const receivePurchaseOrder = async (purchaseId) => {
    const response = await api.post(
        `/purchase-orders/${purchaseId}/receive`
    );

    return response.data;
};