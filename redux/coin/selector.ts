import { get } from 'lodash';
import { createSelector } from 'reselect';
import { AppState } from 'redux/configStore';
import { selectChainId } from 'redux/preference/selector';
import { CHAIN_INFO, TOKEN_STATUS } from '@common//constant';

export const selectCoinRate = (coin: string) => (state: AppState) =>
  get(state, ['CoinSlice', 'rate', coin, 'usd']) || 0;
export const selectListCoin = (state: AppState) => get(state, ['CoinSlice', 'listCoin']);

export const selectListCoinOfStore = createSelector(selectChainId, selectListCoin, (networkType, listCoin) => {
  return listCoin.filter((item: any) => item?.chainId?.toString() === networkType?.toString());
});

export const selectInitCoinData = (state: AppState) => get(state, 'CoinSlice.initCoinData');

export const selectTokenAddress = (currenyKey: string) =>
  createSelector(selectListCoinOfStore, (listCoinOfStore: any) => {
    const coinData = listCoinOfStore.find((item: any) => item.value === currenyKey);
    return coinData?.tokenId;
  });

export const selectCoinDecimal = (currencyKey: string) =>
  createSelector(selectListCoinOfStore, (listCoinOfStore: any) => {
    const coinData = listCoinOfStore.find((item: any) => item.value === currencyKey);
    return coinData?.decimal;
  });

export const selectCanCoinUseBiconomy = (currencyKey: string) =>
  createSelector(selectListCoinOfStore, (listCoinOfStore: any) => {
    const coinData = listCoinOfStore.find((item: any) => item.value === currencyKey);
    return coinData?.canUseBiconomy;
  });

export const selectMoonpayKey = (currencyKey: string) =>
  createSelector(selectListCoinOfStore, (listCoinOfStore: any) => {
    const coinData = listCoinOfStore.find((item: any) => item.value === currencyKey);
    return coinData?.moonpayKey;
  });

export const selectListCoinOfStoreActive = createSelector(selectListCoinOfStore, (listCoinOfStore) => {
  return listCoinOfStore.filter((item: any) => item.status === TOKEN_STATUS.ACTIVE);
});

export const selectServiceFee = (currenyKey: string) =>
  createSelector(selectListCoinOfStore, (listCoinOfStore) => {
    return (listCoinOfStore.find((item: any) => item.value === currenyKey) || {}).serviceFee || 0;
  });
