import { get } from 'lodash';
import { AppState } from 'redux/configStore';

export const selectListBlog = (state: AppState) => get(state, 'BlogSlice.blog.records') || [];

export const selectTotalBlog = (state: AppState) => get(state, 'BlogSlice.blog.total') || 0;

export const selectBlogHighlight = (state: AppState) => get(state, ['BlogSlice', 'highlight']) || [];

export const selectListBlogCategory = (state: AppState) => get(state, 'BlogSlice.category.records') || [];

export const selectBlogDetail = (state: AppState) => get(state, 'BlogSlice.blogDetail') || {};

export const selecteCategoryOfBlogDetail = (state: AppState) => get(state, 'BlogSlice.blogDetail.categoryId');
