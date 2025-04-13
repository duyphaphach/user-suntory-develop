import { createSlice } from '@reduxjs/toolkit';

type DiscoverType = {
  listCategories: any;
  filterData: any;
  searchTotal: number;
  isLoadMore: boolean;
  categoryId: string;
  currentSearchParam: any;
};

const initialState: DiscoverType = {
  listCategories: [],
  filterData: [],
  searchTotal: 0,
  isLoadMore: false,
  categoryId: '',
  currentSearchParam: {},
};

export const discoverSlice = createSlice({
  name: 'discover',
  initialState,
  reducers: {
    filterStart: (state, action: any) => {
      return {
        ...state,
        address: action.payload?.params?.address,
        currentSearchParam: action.payload?.params,
      };
    },
    filterSuccess: (state, action: any) => {
      return {
        ...state,
        filterData: action.payload.records,
        searchTotal: action.payload.total,
      };
    },
    categoryStart: (state) => ({
      ...state,
      listCategories: [],
    }),
    categorySuccess: (state, action: any) => {
      return {
        ...state,
        listCategories: action.payload.records,
      };
    },
    getCategoryId: (state, action: any) => ({
      ...state,
      categoryId: action.payload,
    }),
  },
});

export const { filterStart, filterSuccess, categoryStart, categorySuccess, getCategoryId } = discoverSlice.actions;

export default discoverSlice.reducer;
