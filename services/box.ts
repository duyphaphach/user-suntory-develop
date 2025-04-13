import { api } from './api';

export const getBoxDetailAPI = ({ id, host, urlCode }: { id: any; host: any; urlCode: any }) => {
  return api.get('/user-box/detail', { host, boxId: id, urlCode });
};

export const getListBoxApi = (params?: any) => {
  return api.get(`/user-box`, params);
};

export const getListBoxEventApi = (params?: any) => {
  return api.get(`/user-box/events`, params);
};

export const openBoxApi = (params?: any) => {
  return api.post(`/user-box/open-box`, params);
};

export const myBoxApi = (params?: any) => {
  return api.get(`/user-box/my-box`, params);
};

export const updateBoxStatusApi = (params?: any) => {
  return api.post(`/user-box/confirm-open-box`, params);
};

export const getBoxEventDetailApi = ({ id }: { id: any }) => {
  return api.get(`/user-box/events/${id}`);
};

export const getListRevealedApi = (params?: any) => {
  return api.post('/user-nftify/list-by-token', params);
};
