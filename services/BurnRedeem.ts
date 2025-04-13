import { api } from './api';

export const getAirdropEventDetailApi = (params: any) => {
  return api.get('/user-airdrop', params);
};

export const getBurnRedeemDetailApi = (params: any) => {
  return api.get(`/user-burn-redeem/detail/`, params);
};

export const getBurnRedeemList = (params: any) => {
  return api.get(`/user-burn-redeem`, params);
};

export const getAvaiableClaimApi = (params: any) => {
  return api.get(`/user-burn-redeem/avai-claim-quantity`, params);
};

export const getBurnRedeemHistoryApi = (payload: any) => {
  return api.get(`/user-burn-redeem/history`, payload);
};

export const countViewBurnRedeemApi = (params: any) => {
  return api.post(`user-burn-redeem/views`, params);
};
