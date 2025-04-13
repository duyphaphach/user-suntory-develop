import { getIsCardanoChain } from 'utils/cardano';
import { api } from './api';

export const getNFTDetailAPI = ({
  id,
  host,
  urlCode,
  storeNetworkType,
}: {
  id: any;
  host: any;
  urlCode: any;
  storeNetworkType: any;
}) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.get(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/user-nftify/details`, { host, nftifyId: id, urlCode });
  }
  return api.get('/user-nftify/details', { host, nftifyId: id, urlCode });
};

export const getListOfferSellOrderAPI = (params: any) => {
  return api.get(`/user-make-offer`, params);
};

export const getListMyOfferAPI = (params: any) => {
  return api.get(`/user-make-offer/myOffer`, params);
};

export const makeOfferAPI = (params: any) => {
  const { body } = params;
  return api.post(`/user-make-offer`, body);
};

export const getListPurchaseHistoryAPI = (payload: any, storeNetworkType: any) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.get(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/purchase/buyer`, payload);
  }
  return api.get(`/purchase/buyer`, payload);
};
export const getListSaleHistoryApi = (payload: any, storeNetworkType: any) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.get(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/purchase/sale`, payload);
  }
  return api.get(`/purchase/sale`, payload);
};

export const buyNftByBuyerAPI = (params: any) => {
  return api.put(`/purchase/buy`, params);
};

export const createBuyNftByBuyerAPI = (params: any) => {
  return api.post(`/purchase/buy`, params);
};

export const cancelOfferApi = (params: any) => {
  return api.post(`/purchase/cancelOffer`, params);
};

export const getListMyNFTAPI = (params: any) => {
  return api.get('/purchase/mynft', params);
};

export const countViewsNftAPI = ({ host, urlCode }: { host: any; urlCode: any }) => {
  return api.post('/user-nftify/views', { host, urlCode });
};

export const getHiddenContentApi = ({ nftifyId }: { nftifyId: any }) => {
  return api.get('/user-nftify/unlockable-content', { nftifyId });
};

export const getResellNftDataApi = ({ nftId }: { nftId: string }) => {
  return api.get('/nft-resell/detail', { nftId });
};

export const createResellApi = (params: any, storeNetworkType: any) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.post(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/nft-order-resell`, params);
  }
  return api.post('/nft-order-resell', params);
};

export const cancelResellTmpApi = ({
  txId,
  id,
  storeNetworkType,
}: {
  txId: string;
  id: string;
  storeNetworkType: any;
}) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.post(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/nft-order-resell/cancel-temp`, { txId, id });
  }
  return api.post('/nft-order-resell/cancel-temp', { txId, id });
};

export const cancelResellApi = ({ txId, id }: { txId: string; id: string }) => {
  return api.post('/nft-order-resell/cancel', { txId, id });
};

export const getListOwnerNftApi = (params: any) => {
  return api.get('/nft-resell', params);
};

export const buyNowFromResellTmpAPI = (params: any) => {
  return api.put('/nft-order-resell/purchase-tmp', params);
};

export const createBuyNowFromResellTmpAPI = (params: any, storeNetworkType: any) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.post(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/nft-order-resell/purchase-tmp`, params);
  }
  return api.post('/nft-order-resell/purchase-tmp', params);
};

export const buyNowFromResellSuccessAPI = (params: any) => {
  return api.post('/nft-order-resell/purchase', params);
};

export const deleteBuyNowFromResellApiTmp = (params: any) => {
  return api.delete('/nft-order-resell/reject/' + `${params}`, {});
};

export const deleteBuyNowFromApi = (params: any) => {
  return api.delete('/purchase/reject/' + `${params}`, {});
};

export const searchForDiscountCodeApi = (params: any) => {
  return api.get('/discount/verify/verify-code', params);
};

export const getListBidApi = (params: any) => {
  return api.get(`/user-make-offer`, params);
};

export const verifyWhiteListApi = (params: string) => {
  return api.get(`/whitelist/check/${params}`);
};

export const updateAuctionSOApi = (params: any) => {
  return api.put('/sell-order/time-auction-status', params);
};

export const getRecomendNftApi = (params: any) => {
  return api.get('/user-nftify/recommended', params);
};

export const refreshMetadataApi = (params: any) => {
  return api.post('/collections/refresh-nft-data', params);
};

export const updateResellTempApi = (params: any, storeNetworkType: any) => {
  if (getIsCardanoChain(storeNetworkType)) {
    return api.put(`${process.env.NEXT_PUBLIC_API_URL_CARDANO}/nft-order-resell/update-temp`, params);
  }
  return api.put('/nft-order-resell/update-temp', params);
};

export const getWhiteListDetailApi = (id: string) => {
  return api.get(`/whitelist/${id}`);
};

export const transferNFTAPI = (body: any) => {
  return api.post('/user-nftify/transfer-nft', body);
};

export const checkStatusPurchaseApi = (id: string) => {
  return api.get(`/purchase/status/${id}`);
};

export const checkStatusTransferApi = (id: string) => {
  return api.get(`/user-nftify/status/${id}`);
};

export const updateCrossmintData = (body: any, id: any) => {
  return api.post(`/purchase/event-crossmint/${id}`, body);
};

export const checkStatusCrossmintData = (id: any) => {
  return api.get(`/purchase/status-crossmint/${id}`);
};
