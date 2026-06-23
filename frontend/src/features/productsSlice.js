import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

export const fetchProducts = createAsyncThunk('products/fetch', async ({ page = 1, limit = 10 } = {}) => {
  const response = await API.get(`/products?page=${page}&limit=${limit}`);
  return response.data;
});

export const createProduct = createAsyncThunk('products/create', async (formData) => {
  const response = await API.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', pagination: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      });
  }
});

export default productsSlice.reducer;
