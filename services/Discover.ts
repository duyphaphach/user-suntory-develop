import { api } from './api';

export const postFilterApi = (params: any) => {
  return api.get('/user-nftify', params);
};

export const getCategoryApi = () => {
  return api.get(`/user-nftify/category/list`, { limit: 100 });
};
