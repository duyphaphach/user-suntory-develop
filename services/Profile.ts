import { api } from './api';

export const getAccountAPI = () => {
  return api.get('/my-account');
};

export const updateAccountAPI = (params: any) => {
  return api.put('/my-account', params);
};

export const skipUpdateAccountAPI = () => {
  return api.post('/my-account/buyer-skip');
};
