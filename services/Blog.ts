import { api } from './api';

let baseUrl = process.env.NEXT_PUBLIC_BLOG_API_URL;
const isServer = typeof window === 'undefined';
if (isServer) {
  baseUrl = process.env.NEXT_PUBLIC_BLOG_INTERNAL_API_URL;
}
export const getBlogListApi = (params: any) => {
  return api.get(`${baseUrl}/blog/buyer`, params);
};
export const getBlogApi = (params: any) => {
  return api.get(`${baseUrl}/blog/buyer/details`, params);
};
export const getBlogCategoryApi = (params: any) => {
  return api.get(`${baseUrl}/blog-category/buyer`, params);
};
