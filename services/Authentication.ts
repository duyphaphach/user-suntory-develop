import { api } from './api';

export const postLogInApi = (params: any) => {
  return api.post('/auth/buyer/login', params);
};

export const postWeb2GetOtpApi = (params: { email: string; chainId: number | undefined; type: number }) => {
  return api.post('/auth/buyer/send-code', params);
};

export const postWeb2VerifyOtpAndLoginApi = (params: { email: string; code: string }) => {
  return api.post('/auth/buyer-web2/login', params);
};

export const postWeb2VerifyOtpApi = (params: { email: string; code: string }) => {
  return api.post('/auth/buyer-web2/verify-code-transfer', params);
};
