import { api } from './api';

export const getMaintainModeApi = () => {
  return api.get(`/maintain`);
};
