import axios from './axios';
import { Product, ProductsResponse } from '../types';

export const productApi = {
    getProducts: async (params?: {
        category?: string;
        gender?: string;
        search?: string;
        limit?: number;
        page?: number;
    }): Promise<ProductsResponse> => {
        const response = await axios.get('/products', { params });
        return response.data;
    },

    getProductById: async (id: string): Promise<Product> => {
        const response = await axios.get(`/products/id/${id}`);
        return response.data;
    },

    createProduct: async (product: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
        const response = await axios.post('/products', product);
        return response.data;
    },

    updateProduct: async (id: string, product: Partial<Product>): Promise<Product> => {
        const response = await axios.put(`/products/${id}`, product);
        return response.data;
    },

    deleteProduct: async (id: string): Promise<void> => {
        await axios.delete(`/products/${id}`);
    },

    getCategories: async (): Promise<string[]> => {
        const response = await axios.get('/products/categories');
        return response.data;
    },
};
