
import api from './axios';

export const getCategories = async () => {
    const response = await api.get('/categories', {
        params: {
            limit: 100,
            offset: 0
        }
    });

    return response.data;
};

export const createCategory = async (categoryData) => {
    const response = await api.post('/categories', categoryData);
    return response.data;
};

export const updateCategory = async (categoryId, categoryData) => {
    const response = await api.patch(
        `/categories/${categoryId}`,
        categoryData
    );

    return response.data;
};
