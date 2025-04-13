import { createSlice } from '@reduxjs/toolkit';

type LayoutState = {
  N1Address: string;
  NftifyAddress: string;
  NftifyExchangeAddress: string;
  status: any;
  statusWatchMetamask: boolean;
  tokenData: {};
  language: string;
  previousPathName: string;
  positionScrollTop: number;
  positionScrollTopCollection: number;
  isNFTDetailPage: boolean;
};

const initialState: LayoutState = {
  N1Address: '',
  NftifyAddress: '',
  NftifyExchangeAddress: '',
  status: null,
  statusWatchMetamask: false,
  tokenData: {},
  language: '',
  previousPathName: '',
  positionScrollTop: 0,
  positionScrollTopCollection: 0,
  isNFTDetailPage: false,
};

export const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    getConfigAddress: (state) => ({
      ...state,
    }),
    getConfigAddressSuccess: (state, action) => {
      return {
        ...state,
        N1Address: action.payload.N1ADDRESS,
        NftifyAddress: action.payload.NFTIFYADDRESS,
        NftifyExchangeAddress: action.payload.NFTIFY_EXCHANGE_ADDRESS,
        tokenData: action.payload,
      };
    },
    getStatusDiscover: (state, action) => ({
      ...state,
      status: action.payload,
    }),
    getStatusWatchMetamask: (state, action) => ({
      ...state,
      statusWatchMetamask: action.payload,
    }),
    getCurrentLanguageStart: (state, action) => ({
      ...state,
    }),
    getCurrentLanguageSuccess: (state, action) => ({
      ...state,
      language: action.payload.language,
    }),
    getPreviousPathName: (state, action) => ({
      ...state,
      previousPathName: action.payload,
    }),
    getPositionScroll: (state, action) => ({
      ...state,
      positionScrollTop: action.payload,
    }),
    getPositionScrollCollection: (state, action) => ({
      ...state,
      positionScrollTopCollection: action.payload,
    }),
    getStatusNftDetail: (state, action) => ({
      ...state,
      isNFTDetailPage: action.payload,
    }),
  },
});

export const {
  getConfigAddress,
  getConfigAddressSuccess,
  getStatusDiscover,
  getStatusWatchMetamask,
  getCurrentLanguageStart,
  getCurrentLanguageSuccess,
  getPreviousPathName,
  getPositionScroll,
  getPositionScrollCollection,
  getStatusNftDetail,
} = layoutSlice.actions;

export default layoutSlice.reducer;
