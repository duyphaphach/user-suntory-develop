import { api } from './api';

export const getSaleHistoryApi = (params: any) => {
  return api.get(`/user-nftify/sold/list`, params);
};
