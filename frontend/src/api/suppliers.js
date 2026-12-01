
import api from './axios';

// Get suppliers with optional search and status filters
export const getSuppliers = async (params = {}) => {
    const response = await api.get('/suppliers', {
        params: {
            limit: 100,
            offset: 0,
            ...params
        }
    });

    return response.data;
};

// Get one supplier
export const getSupplier = async (supplierId) => {
    const response = await api.get(`/suppliers/${supplierId}`);
    return response.data;
};

// Create supplier
export const createSupplier = async (supplierData) => {
    const response = await api.post('/suppliers', supplierData);
    return response.data;
};

// Update supplier
export const updateSupplier = async (supplierId, supplierData) => {
    const response = await api.patch(
        `/suppliers/${supplierId}`,
        supplierData
    );

    return response.data;
};
