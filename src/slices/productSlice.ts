import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductsResponse } from '../types';
import { productApi } from '../api/productApi';

interface ProductState {
    products: Product[];
    currentProduct: Product | null;
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    } | null;
    loading: boolean;
    error: string | null;
}

const initialState: ProductState = {
    products: [],
    currentProduct: null,
    pagination: null,
    loading: false,
    error: null,
};

// Async thunks
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (params?: {
        category?: string;
        gender?: string;
        search?: string;
        limit?: number;
        page?: number;
    }) => {
        const response = await productApi.getProducts(params);
        return response;
    }
);

export const fetchProductById = createAsyncThunk(
    'products/fetchProductById',
    async (id: string) => {
        const response = await productApi.getProductById(id);
        return response;
    }
);

export const createProduct = createAsyncThunk(
    'products/createProduct',
    async (product: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>) => {
        const response = await productApi.createProduct(product);
        return response;
    }
);

export const updateProduct = createAsyncThunk(
    'products/updateProduct',
    async ({ id, product }: { id: string; product: Partial<Product> }) => {
        const response = await productApi.updateProduct(id, product);
        return response;
    }
);

export const deleteProduct = createAsyncThunk(
    'products/deleteProduct',
    async (id: string) => {
        await productApi.deleteProduct(id);
        return id;
    }
);

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        clearCurrentProduct: (state) => {
            state.currentProduct = null;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch products
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<ProductsResponse>) => {
                state.loading = false;
                state.products = action.payload.products;
                state.pagination = action.payload.pagination;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch products';
            })
            // Fetch product by ID
            .addCase(fetchProductById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductById.fulfilled, (state, action: PayloadAction<Product>) => {
                state.loading = false;
                state.currentProduct = action.payload;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch product';
            })
            // Create product
            .addCase(createProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createProduct.fulfilled, (state, action: PayloadAction<Product>) => {
                state.loading = false;
                state.products.unshift(action.payload);
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to create product';
            })
            // Update product
            .addCase(updateProduct.fulfilled, (state, action: PayloadAction<Product>) => {
                const index = state.products.findIndex((p) => p._id === action.payload._id);
                if (index !== -1) {
                    state.products[index] = action.payload;
                }
                state.currentProduct = action.payload;
            })
            // Delete product
            .addCase(deleteProduct.fulfilled, (state, action: PayloadAction<string>) => {
                state.products = state.products.filter((p) => p._id !== action.payload);
            });
    },
});

export const { clearCurrentProduct, clearError } = productSlice.actions;
export default productSlice.reducer;
