import { get } from 'lodash';
import { getNetworkKeyByChain } from 'utils';

export const selectLanguage = (state: any) => state.LayoutSlice?.language;
export const selectPreviousPathName = (state: any) => state.LayoutSlice?.previousPathName;
export const selectPositionScrollTop = (state: any) => state.LayoutSlice?.positionScrollTop;
export const selectPositionScrollTopCollection = (state: any) => state.LayoutSlice?.positionScrollTopCollection;
export const selectIsNFTDetailPage = (state: any) => state.LayoutSlice?.isNFTDetailPage;

export const selectNftifyExchangeAddress = (state: any) => getNetworkKeyByChain(state, 'NFTIFY_EXCHANGE_ADDRESS');

export const selectBicoMetaAddress = (state: any) => getNetworkKeyByChain(state, 'NFTIFY_EXCHANGE_ADDRESS');
