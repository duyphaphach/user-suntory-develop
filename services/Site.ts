import { api } from './api';

export const getPageAPI = (key: number) => {
  return api.get(`/stores/${key}/page/detail`);
};
