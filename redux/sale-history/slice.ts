import { createSlice } from '@reduxjs/toolkit';

type SaleHistoryState = {
  account: any;
  saleHistory: any[];
  totalSaleHistory: number;
  currentSearchParam: any;
};

const initialState: SaleHistoryState = {
  account: {},
  saleHistory: [],
  totalSaleHistory: 0,
  currentSearchParam: {},
};

export const saleHistorySlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    getSaleHistoryStart: (state, action) => {
      return {
        ...state,
        currentSearchParam: action.payload?.params,
      };
    },
    getSaleHistorySuccess: (state, action) => {
      return {
        ...state,
        saleHistory: action.payload.records,
        totalSaleHistory: action.payload.total,
      };
    },
  },
});

export const { getSaleHistoryStart, getSaleHistorySuccess } = saleHistorySlice.actions;

export default saleHistorySlice.reducer;
