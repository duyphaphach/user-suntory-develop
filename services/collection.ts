import { getIsCardanoChain } from 'utils/cardano';
import { api } from './api';

export const getCollectionDetailAPI = ({ id, host, urlCode }: { id: any; host: any; urlCode: any }) => {
  return api.get('/collections/details', { host, collectionId: id, urlCode });
};

export const getListNftOfCollectionAPI = ({
  offset,
  limit,
  collectionId,
  status,
}: {
  offset: any;
  limit: any;
  collectionId: any;
  status?: string;
}) => {
  return api.get('/user-nftify', { offset, limit, collectionId, status });
};

export const getListCollectionApi = (params: any) => {
  return api.get('/collections/search-collections', params);
};

export const getCollectionSummaryApi = (params: any, storeNetworkType: any) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.get(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/collections/statistical`, params);
  }
  return api.get('/collections/statistical', params);
};
