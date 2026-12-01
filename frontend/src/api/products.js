
import api from './axios';

// Get products
export const getProducts = async () => {
    const response = await api.get('/products', {
        params: { limit: 100, offset: 0 }
    });
    return response.data;
};

// Get one product
export const getProduct = async (sku) => {
    const response = await api.get(`/products/${sku}`);
    return response.data;
};

// Create product
export const createProduct = async (productData) => {
    const response = await api.post('/products', productData);
    return response.data;
};

// Update product
export const updateProduct = async (sku, productData) => {
    const response = await api.patch(`/products/${sku}`, productData);
    return response.data;
};

// Adjust stock
export const adjustStock = async (sku, quantityChange, remarks) => {
    const response = await api.post(
        `/products/${sku}/stock-adjustments`,
        null,
        {
            params: {
                quantity_change: quantityChange,
                remarks: remarks
            }
        }
    );
    return response.data;
};

// Get categories
export const getCategories = async () => {
    const response = await api.get('/categories', {
        params: { limit: 100, offset: 0 }
    });
    return response.data;
};
