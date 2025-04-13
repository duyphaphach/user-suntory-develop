import { createSlice } from '@reduxjs/toolkit';

const initialState: any = {
  listCoin: [],
  rate: {},
  initCoinData: false,
};

export const coinSlice = createSlice({
  name: 'coin',
  initialState,
  reducers: {
    getCoinRateStart: (state, action) => ({
      ...state,
    }),
    getCoinRateSuccess: (state, action) => {
      return {
        ...state,
        rate: {
          ...state.rate,
          ...action.payload,
        },
      };
    },
    getListCoinStart: (state) => ({
      ...state,
    }),
    getListCoinSuccess: (state, action) => ({
      ...state,
      listCoin: action.payload,
      initCoinData: true,
    }),
  },
});

export const { getCoinRateStart, getCoinRateSuccess, getListCoinStart, getListCoinSuccess } = coinSlice.actions;

export default coinSlice.reducer;
