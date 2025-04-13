import { get } from 'lodash';
import { createSelector } from 'reselect';

import { AppState } from 'redux/configStore';
import { NFT_RESELL_STATUS, RESELL_ORDER_STATUS } from '@common//constant';

export const selectNFT = (urlCode: string) => (state: AppState) => get(state, ['NFTSlice', 'nft', urlCode]);
export const selectListNFT = (state: AppState) => get(state, ['NFTSlice', 'nft']);
export const selectRecomendListNFT = (state: AppState) => get(state, ['NFTSlice', 'recomendNftList']);
export const selectListOffer = (state: AppState) => state.NFTSlice.listOfferSellOrder;
export const selectListMyNFT = (state: AppState) => state.NFTSlice.listMyNFT;
export const selectHiddenContent = (state: AppState) => state.NFTSlice.hiddenContent;
export const selectResellDataNft = (id: string) => (state: AppState) =>
  get(state, ['NFTSlice', 'resellData', id]) || {};

export const selectListOwnerNft = (id: string) => (state: AppState) => get(state, ['NFTSlice', 'listOwner', id]) || {};
export const selectFirstOwnerNftIsSelling = (id: string) =>
  createSelector(selectListOwnerNft(id), (listOwnerNft: any) => {
    const firstOwner = get(listOwnerNft, ['records', 0]);
    if (
      firstOwner?.status === NFT_RESELL_STATUS.ONSALE &&
      !firstOwner.isStoreOwner &&
      firstOwner?.nftOrderResell?.status === RESELL_ORDER_STATUS.ACTIVE
    ) {
      return firstOwner;
    }
    return null;
  });

export const selectListBid = (state: AppState) => state.NFTSlice.listBid || {};

export const selectShippingInfo = (state: AppState) => state.NFTSlice.shippingInfo;

export const selectWertConvertData = (state: AppState) => state.NFTSlice.wertConvertData;
