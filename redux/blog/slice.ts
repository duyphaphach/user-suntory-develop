import { createAction, createSlice } from '@reduxjs/toolkit';
import { get } from 'lodash';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';

const initialState = {
  blog: {
    records: [],
    total: 0,
  },
  highlight: [],
  category: {
    records: [],
    total: 0,
  },
  blogDetail: {},
};
const hydrate = createAction<AppState>(HYDRATE);
export const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    getListBlogStart: (state, action) => ({
      ...state,
    }),
    getListBlogSuccess: (state, action) => {
      return {
        ...state,
        blog: action.payload,
      };
    },
    getBlogDetailStart: (state, action) => ({
      ...state,
    }),
    getBlogDetailSuccess: (state, action) => {
      return {
        ...state,
        blogDetail: action.payload,
      };
    },
    getBlogHighlightStart: (state, action) => ({
      ...state,
    }),
    getBlogHighlightSuccess: (state, action) => {
      return {
        ...state,
        highlight: action.payload.records,
      };
    },
    getBlogCategoryStart: (state, action) => ({
      ...state,
    }),
    getBlogCategorySuccess: (state, action) => {
      return {
        ...state,
        category: action.payload,
      };
    },
  },
  // Need Update
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        blogDetail: {
          ...state?.blogDetail,
          ...get(action, 'payload.BlogSlice.blogDetail'),
        },
      };
    });
  },
});

export const {
  getListBlogStart,
  getListBlogSuccess,
  getBlogDetailStart,
  getBlogDetailSuccess,
  getBlogCategoryStart,
  getBlogCategorySuccess,
  getBlogHighlightStart,
  getBlogHighlightSuccess,
} = blogSlice.actions;

export default blogSlice.reducer;
