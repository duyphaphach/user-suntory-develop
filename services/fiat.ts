import { api } from './api';

export const getMoonpayDataApi = (params: any) => {
  return api.post('/moonpay/sign-url-buy', params);
};

export const getWertConvertApi = (params: any) => {
  return api.post('/purchase/wert-convert', params);
};
