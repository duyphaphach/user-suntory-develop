import { createSlice } from '@reduxjs/toolkit';

const initialState = {};

export const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    getHighlightData: (state, action) => ({
      ...state,
    }),
    getProductData: (state, action) => ({
      ...state,
    }),
    getCategoryData: (state, action) => ({
      ...state,
    }),
    getCollectionData: (state, action) => ({
      ...state,
    }),
    getBlogData: (state, action) => ({
      ...state,
    }),
  },
});

export const { getHighlightData, getProductData, getCategoryData, getCollectionData, getBlogData } = homeSlice.actions;

export default homeSlice.reducer;
