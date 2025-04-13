import { CREATOR_TYPE } from '@common//constant';

export const getCoinData = ({ currencyKey, listCoinOfStore }: { currencyKey: string; listCoinOfStore: any }) => {
  const coinData = listCoinOfStore.find((item: any) => item.value === currencyKey);
  return coinData;
};

export const checkNftCreateByArtist = (nft: any) => {
  return nft?.creatorType === CREATOR_TYPE.ARTIST;
};
