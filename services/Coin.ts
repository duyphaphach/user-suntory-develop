import { SELL_METHOD } from '@common//constant';
import { api } from './api';

export const getCoinRateApi = ({ ids, vs_currencies }: { ids: string; vs_currencies: string }) => {
  return api.get('https://api.coingecko.com/api/v3/simple/price', { ids, vs_currencies }, true);
};

export const getListCoinApi = () => {
  return api.get('/stores/list-store-token', { limit: 0, offset: 0, saleMethod: SELL_METHOD.SECONDARY });
};
