import { api } from './api';

export const getProductList = (params: any) => {
  return api.get('/user-nftify', params);
};

export const getCategoryApi = (params: any) => {
  return api.get(`/user-nftify/category/list`, params);
};

export const getAddressApi = () => {
  return api.get(`/nft-config`);
};

export const getHighlightItem = ({ objectIds }: any) => {
  return api.get(`/user-nftify/highlight/list`, { objectIds });
};

export const getLanguageApi = (params: any) => {
  return api.get('/stores/language', params);
};
