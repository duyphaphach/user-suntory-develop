import { createSlice } from '@reduxjs/toolkit';

type SiteType = {
  pageDetail: any;
};

const initialState: SiteType = {
  pageDetail: {},
};

export const SiteSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    getPageStart: (state, action: any) => ({
      ...state,
    }),
    getPageSuccess: (state, action: any) => {
      return {
        ...state,
        pageDetail: action.payload,
      };
    },
  },
});

export const { getPageStart, getPageSuccess } = SiteSlice.actions;

export default SiteSlice.reducer;
