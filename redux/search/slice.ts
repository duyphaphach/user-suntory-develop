import { createSlice } from '@reduxjs/toolkit';

type DiscoverType = {
  listCategories: Array<{ params: any }>;
  searchData: any;
  searchTotal: number;
};

const initialState: DiscoverType = {
  listCategories: [],
  searchData: [],
  searchTotal: 0,
};

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    searchStart: (state, action: any) => ({
      ...state,
    }),
    searchSuccess: (state, action: any) => {
      return {
        ...state,
        searchData: action.payload.records,
        searchTotal: action.payload.total,
      };
    },
    searchCollectionStart: (state, action: any) => ({
      ...state,
    }),
    searchMysteryBoxStart: (state, action: any) => ({
      ...state,
    }),
    searchBoxEventStart: (state, action: any) => ({
      ...state,
    }),
    searchAirdropEventStart: (state, action: any) => ({
      ...state,
    }),
    searchBurnRedeemEventStart: (state, action: any) => ({
      ...state,
    }),
    resetSearchData: (state) => ({
      ...state,
      searchData: [],
      searchTotal: 0,
    }),
  },
});

export const {
  searchStart,
  searchSuccess,
  searchCollectionStart,
  resetSearchData,
  searchMysteryBoxStart,
  searchBoxEventStart,
  searchAirdropEventStart,
  searchBurnRedeemEventStart,
} = searchSlice.actions;

export default searchSlice.reducer;
