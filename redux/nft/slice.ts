import { NOT_FOUND, OFFER_STATUS } from '@common//constant';
import { createAction, createSlice } from '@reduxjs/toolkit';
import { get } from 'lodash';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';

type NftState = {
  nft: any;
  listMyOffer: {
    records: Array<any>;
    total: number;
  };
  listOfferSellOrder: {
    records: Array<any>;
    total: number;
    hasMore: boolean;
    searchLimit: number;
  };
  listPurchaseHistory: {
    records: Array<any>;
    total: number;
  };
  listSaleHistory: {
    records: Array<any>;
    total: number;
  };
  listMyNFT: {};
  hiddenContent: any;
  resellData: any;
  listOwner: any;
  listBid: {
    records: Array<any>;
    total: number;
    hasMore: boolean;
    searchLimit: number;
  };
  shippingInfo: {
    agreeToReceive: boolean;
    info: {};
  };
  recomendNftList: any;
  wertConvertData: any;
};

const initialState: NftState = {
  nft: {},
  listMyOffer: {
    records: [],
    total: 0,
  },
  listOfferSellOrder: {
    records: [],
    total: 0,
    hasMore: true,
    searchLimit: 0,
  },
  listPurchaseHistory: {
    records: [],
    total: 0,
  },
  listMyNFT: {},
  hiddenContent: '',
  resellData: {},
  listOwner: {},
  listSaleHistory: {
    records: [],
    total: 0,
  },
  listBid: {
    records: [],
    total: 0,
    hasMore: true,
    searchLimit: 0,
  },
  shippingInfo: {
    agreeToReceive: false,
    info: {},
  },
  recomendNftList: [],
  wertConvertData: {},
};

const hydrate = createAction<AppState>(HYDRATE);

export const nftSlice = createSlice({
  name: 'nft',
  initialState,
  reducers: {
    getNFTDetailStart: (state, action) => ({
      ...state,
    }),
    getNFTDetailSuccess: (state, action) => {
      const { data, urlCode } = action.payload;

      return {
        ...state,
        nft: {
          [urlCode]: data,
        },
      };
    },
    getNFTDetailFailed: (state, action) => {
      const { urlCode } = action.payload;
      return {
        ...state,
        nft: {
          [urlCode]: NOT_FOUND,
        },
      };
    },

    getListOfferSellOrderStart: (state, action) => {
      return {
        ...state,
        listOfferSellOrder: {
          ...state.listOfferSellOrder,
          hasMore: false,
          searchLimit: action.payload.data.limit,
        },
      };
    },
    getListOfferSellOrderSuccess: (state, action) => {
      return {
        ...state,
        listOfferSellOrder: action.payload,
      };
    },
    getListOfferSellOrderFailed: (state, action) => ({
      ...state,
    }),

    getListMyOfferStart: (state, action) => ({
      ...state,
      params: action.payload,
    }),
    getListMyOfferSuccess: (state, action) => {
      return {
        ...state,
        listMyOffer: action.payload,
      };
    },
    getListMyOfferFailed: (state, action) => ({
      ...state,
    }),

    makeOfferStart: (state, action) => ({
      ...state,
    }),

    getListPurchaseHistoryStart: (state, action) => ({
      ...state,
      params: action.payload,
    }),
    getListPurchaseHistorySuccess: (state, action) => {
      return {
        ...state,
        listPurchaseHistory: action.payload,
      };
    },
    getListSaleHistoryStart: (state, action) => ({
      ...state,
      params: action.payload,
    }),
    getListSaleHistorySuccess: (state, action) => {
      return {
        ...state,
        listSaleHistory: action.payload,
      };
    },
    getListPurchaseHistoryFailed: (state, action) => ({
      ...state,
    }),

    cancelOfferStart: (state, action) => ({
      ...state,
      params: action.payload,
    }),
    cancelOfferSuccess: (state, { payload }) => {
      const newListMyOffer = state.listMyOffer.records.reduce((acc, cur) => {
        const currentOfferItem =
          cur._id === payload.offerId
            ? {
                ...cur,
                status: OFFER_STATUS.PROCESSING,
              }
            : { ...cur };
        return acc.concat(currentOfferItem);
      }, []);

      return {
        ...state,
        listMyOffer: {
          ...state.listMyOffer,
          records: newListMyOffer,
        },
      };
    },
    cancelOfferFailed: (state, action) => ({
      ...state,
    }),
    getListMyNFTStart: (state, action) => ({
      ...state,
      listMyNFT: {
        ...state.listMyNFT,
        searchLimit: action.payload.limit,
      },
    }),
    getListMyNFTSuccess: (state, action) => ({
      ...state,
      listMyNFT: action.payload,
    }),
    getListMyNFTFailed: (state) => ({
      ...state,
    }),
    getHiddenContentStart: (state, action) => ({
      ...state,
    }),
    getHiddenContentSuccess: (state, action) => ({
      ...state,
      hiddenContent: action.payload,
    }),
    getHiddenContentFailed: (state) => ({
      ...state,
      hiddenContent: '',
    }),
    getResellNftDataStart: (state, action) => ({
      ...state,
    }),
    getResellNftDataSuccess: (state, action: any) => {
      const { nftId } = action.payload;
      return {
        ...state,
        resellData: {
          ...state.resellData,
          [nftId]: action.payload,
        },
      };
    },
    getResellNftDataFailed: (state, action) => {
      const { nftId } = action.payload;
      return {
        ...state,
        resellData: {
          ...state.resellData,
          [nftId]: null,
        },
      };
    },
    createResellStart: (state, action) => ({
      ...state,
    }),
    createResellSuccess: (state, action) => ({
      ...state,
    }),
    createResellFailed: (state, action) => ({
      ...state,
    }),
    cancelResellTmpStart: (state, action) => ({
      ...state,
    }),
    cancelResellTmpSuccess: (state, action) => ({
      ...state,
    }),
    cancelResellTmpFailed: (state, action) => ({
      ...state,
    }),
    cancelResellStart: (state, action) => ({
      ...state,
    }),
    cancelResellSuccess: (state, action) => ({
      ...state,
    }),
    cancelResellFailed: (state, action) => ({
      ...state,
    }),
    getListOwnerNftStart: (state, action) => ({
      ...state,
      hasMore: false,
      searchLimit: action.payload.limit,
    }),
    getListOwnerNftSuccess: (state, action: any) => {
      const { nftId, data, hasMore, searchLimit } = action.payload;

      return {
        ...state,
        listOwner: {
          ...state.listOwner,
          [nftId]: {
            ...data,
            hasMore,
            searchLimit,
          },
        },
      };
    },
    getListOwnerNftFailed: (state, action) => {
      const { nftId } = action.payload;
      return {
        ...state,
        listOwner: {
          ...state.listOwner,
          [nftId]: null,
        },
      };
    },
    getListBidStart: (state, action) => {
      return {
        ...state,
        listBid: {
          ...state.listBid,
          hasMore: false,
          searchLimit: action.payload.data.limit,
        },
      };
    },
    getListBidSuccess: (state, action) => {
      return {
        ...state,
        listBid: action.payload,
      };
    },
    verifyWhiteListStart: (state, action) => ({
      ...state,
    }),
    updateAuctionSOStart: (state, action) => ({
      ...state,
    }),
    updateShippingInfoSuccess: (state, action) => ({
      ...state,
      shippingInfo: {
        agreeToReceive: action.payload.agreeToReceive,
        info: action.payload.info,
      },
    }),
    getRecomendNftStart: (state, action) => ({
      ...state,
    }),
    getRecomendNftSuccess: (state, action) => ({
      ...state,
      recomendNftList: action.payload,
    }),
    getBuyTempDataStart: (state, action) => ({
      ...state,
    }),
    getBuyResellTempDataStart: (state, action) => ({
      ...state,
    }),
    getWertConvertStart: (state, action) => ({
      ...state,
    }),
    getWertConvertSuccess: (state, action) => ({
      ...state,
      wertConvertData: action.payload,
    }),
    refreshMetaDataStart: (state, action) => ({
      ...state,
    }),
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        nft: {
          ...state?.nft,
          ...get(action, 'payload.NFTSlice.nft'),
        },
      };
    });
  },
});

export const {
  getNFTDetailStart,
  getNFTDetailSuccess,
  getNFTDetailFailed,
  getListOfferSellOrderStart,
  getListOfferSellOrderSuccess,
  getListOfferSellOrderFailed,
  getListMyOfferStart,
  getListMyOfferSuccess,
  getListMyOfferFailed,
  makeOfferStart,
  getListPurchaseHistoryStart,
  getListPurchaseHistorySuccess,
  getListPurchaseHistoryFailed,
  cancelOfferStart,
  cancelOfferSuccess,
  cancelOfferFailed,
  getListMyNFTStart,
  getListMyNFTSuccess,
  getListMyNFTFailed,
  getHiddenContentStart,
  getHiddenContentSuccess,
  getHiddenContentFailed,
  getResellNftDataStart,
  getResellNftDataSuccess,
  getResellNftDataFailed,
  getRecomendNftStart,
  getRecomendNftSuccess,
  createResellStart,
  createResellSuccess,
  createResellFailed,
  cancelResellTmpStart,
  cancelResellTmpSuccess,
  cancelResellTmpFailed,
  cancelResellStart,
  cancelResellSuccess,
  cancelResellFailed,
  getListOwnerNftStart,
  getListOwnerNftSuccess,
  getListOwnerNftFailed,
  getListSaleHistoryStart,
  getListSaleHistorySuccess,
  getListBidStart,
  getListBidSuccess,
  verifyWhiteListStart,
  updateAuctionSOStart,
  updateShippingInfoSuccess,
  getBuyTempDataStart,
  getBuyResellTempDataStart,
  getWertConvertStart,
  getWertConvertSuccess,
  refreshMetaDataStart,
} = nftSlice.actions;

export default nftSlice.reducer;
