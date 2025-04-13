import { createAction, createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import get from 'lodash/get';
import { AppState } from 'redux/configStore';

type AirdropType = { currentSearchParam: any; airdropDetail: any; shippingInfo: any };
const initialState: AirdropType = { currentSearchParam: {}, airdropDetail: {}, shippingInfo: {} };

const hydrate = createAction<AppState>(HYDRATE);

export const airdropSlice = createSlice({
  name: 'airdrop',
  initialState,
  reducers: {
    getListAirdropEventStart: (state, action) => ({
      ...state,
    }),
    getListAirdropEventSuccess: (state, action) => {
      const { key, val } = action.payload;
      return {
        ...state,
        [key]: val,
      };
    },
    getAirdropDetailStart: (state, action) => ({
      ...state,
    }),
    getAirdropDetailSuccess: (state, action) => {
      return {
        ...state,
        airdropDetail: action.payload,
      };
    },
    updateShippingInfoSuccess: (state, action) => ({
      ...state,
      shippingInfo: {
        agreeToReceive: action.payload.agreeToReceive,
        info: action.payload.info,
      },
    }),
    getListAirdropHistoryStart: (state, action) => ({
      ...state,
      params: action.payload,
    }),
    getListAirdropHistorySuccess: (state, action) => {
      return {
        ...state,
        listAirdropHistory: action.payload,
      };
    },
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        airdropDetail: {
          ...get(action, 'payload.AirdropSlice.airdropDetail'),
        },
      };
    });
  },
});

export const {
  getListAirdropEventStart,
  getListAirdropEventSuccess,
  getAirdropDetailStart,
  getAirdropDetailSuccess,
  updateShippingInfoSuccess,
  getListAirdropHistoryStart,
  getListAirdropHistorySuccess,
} = airdropSlice.actions;

export default airdropSlice.reducer;
