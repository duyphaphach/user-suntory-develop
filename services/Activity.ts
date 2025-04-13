import { api } from './api';

export const getListActivityApi = (params: any) => {
  return api.get(`/purchase/activity`, params);
};
