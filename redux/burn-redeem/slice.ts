import { createAction, createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import get from 'lodash/get';
import { AppState } from 'redux/configStore';

type BurnRedeemType = { currentSearchParam: any; burnRedeemDetail: any };
const initialState: BurnRedeemType = { currentSearchParam: {}, burnRedeemDetail: {} };

const hydrate = createAction<AppState>(HYDRATE);

export const burnRedeemSlice = createSlice({
  name: 'burn-redeem',
  initialState,
  reducers: {
    getListBurnRedeemStart: (state, _action) => ({
      ...state,
    }),
    getListBurnRedeemSuccess: (state, action) => {
      const { key, val } = action.payload;

      return {
        ...state,
        [key]: val,
      };
    },

    getBurnRedeemDetailStart: (state, _action) => ({
      ...state,
    }),
    getBurnRedeemDetailSuccess: (state, action) => {
      return {
        ...state,
        burnRedeemDetail: action.payload,
      };
    },

    getBurnRedeemHistoryStart: (state, action) => ({
      ...state,
      params: action.payload,
    }),
    getBurnRedeemHistorySuccess: (state, action) => {
      return {
        ...state,
        listBurnRedeemHistory: action.payload,
      };
    },
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        burnRedeemDetail: {
          ...get(action, 'payload.BurnRedeemSlice.burnRedeemDetail'),
        },
      };
    });
  },
});

export const {
  getListBurnRedeemStart,
  getListBurnRedeemSuccess,
  getBurnRedeemDetailStart,
  getBurnRedeemDetailSuccess,
  getBurnRedeemHistoryStart,
  getBurnRedeemHistorySuccess,
} = burnRedeemSlice.actions;

export default burnRedeemSlice.reducer;
