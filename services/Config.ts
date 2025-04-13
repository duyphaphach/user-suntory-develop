import { api } from './api';

export const getConfigApi = ({ host, previewThemeId }: { host?: string; previewThemeId?: string }): Promise<any> => {
  return api.get(`/stores/config/current/user`, { host, previewThemeId });
};

export const getRawConfigApi = ({ host, themeId }: { host?: string; themeId?: string }): Promise<any> => {
  return api.get(`/stores/config/raw/user`, { host, themeId });
};

export const getStoreInfoApi = (host: string): any => {
  if (host !== 'aronftplace.com') {
    const url = `/stores/config/current/user/${host}/store-name`;
    console.log('getStoreInfoApi url: ', url);
    return api.get(url);
  }
  return null;
};

export const getSummaryStore = (host: string) => {
  if (host !== 'aronftplace.com') {
    return api.get(`/stores/summary/${host}`);
  }
  return null;
};
export const verifyPasswordApi = (data?: any): Promise<any> => {
  const { host, params } = data;
  return api.post(`/stores/verify-password-store/${host}`, params);
};
export const addSubscribeEmailApi = (data?: any): Promise<any> => {
  const { params } = data;
  return api.post(`/stores/subscribe-email`, params);
};

export const checkCloseStoreApi = () => {
  return api.get('/stores/check-close-store');
};

export const getListMetadataApi = () => {
  return api.get('/user-nftify/list-metadata', { offset: 0, limit: 99999 });
};
