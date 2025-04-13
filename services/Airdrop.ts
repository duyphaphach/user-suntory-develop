import { api } from './api';

export const getAirdropEventDetailApi = (params: any) => {
  return api.get('/user-airdrop', params);
};

export const getAirdropDetailApi = (params: any) => {
  return api.get(`/user-airdrop/detail/`, params);
};

export const getAirdropListApi = (params: any) => {
  return api.get(`/user-airdrop`, params);
};

export const getAvaiableClaimApi = (params: any) => {
  return api.get(`/user-airdrop/avai-claim-quantity`, params);
};

export const getListAirdropHistoryApi = (payload: any) => {
  return api.get(`/user-airdrop/history`, payload);
};

export const countViewAirdropApi = (params: any) => {
  return api.post(`user-airdrop/views`, params);
};
