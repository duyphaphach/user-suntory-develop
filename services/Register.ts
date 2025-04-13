import { api } from './api';

export const postRegisterApi = (params: any) => {
  return api.post('/auth/buyer/register', params);
};

export const postResendCodeApi = (params: any) => {
  return api.post('/auth/buyer/resend-code', params);
};

export const postVerifyAccountApi = (params: any) => {
  return api.post('/auth/buyer/verify-account', params);
};
