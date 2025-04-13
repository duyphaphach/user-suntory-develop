import { NOT_FOUND } from '@common//constant';
import { createAction, createSlice } from '@reduxjs/toolkit';
import { get } from 'lodash';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';

type CollectionState = {
  collection: any;
  currentSearchParam: any;
  currentListNft: any;
  collectionSummary: any;
};

const initialState: CollectionState = {
  collection: {},
  currentSearchParam: {},
  currentListNft: [],
  collectionSummary: {},
};

const hydrate = createAction<AppState>(HYDRATE);

export const collectionSlice = createSlice({
  name: 'collectionSlice',
  initialState,
  reducers: {
    getCollectionDetailStart: (state, action) => ({
      ...state,
    }),
    getCollectionDetailSuccess: (state, action) => {
      const { data, urlCode } = action.payload;

      return {
        ...state,
        collection: {
          [urlCode]: data,
        },
      };
    },
    getCollectionDetailFailed: (state, action) => {
      const { urlCode } = action.payload;
      return {
        ...state,
        collection: {
          [urlCode]: NOT_FOUND,
        },
      };
    },
    getCurrentDataCollection: (state, action) => ({
      ...state,
      currentSearchParam: action.payload.params,
      currentListNft: action.payload.data,
    }),
    getCollectionSummaryStart: (state, action) => ({
      ...state,
    }),
    getCollectionSummarySuccess: (state, action) => {
      return {
        ...state,
        collectionSummary: action.payload,
      };
    },
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        collection: {
          ...state?.collection,
          ...get(action, 'payload.CollectionSlice.collection'),
        },
      };
    });
  },
});

export const {
  getCollectionDetailStart,
  getCollectionDetailSuccess,
  getCollectionDetailFailed,
  getCurrentDataCollection,
  getCollectionSummaryStart,
  getCollectionSummarySuccess,
} = collectionSlice.actions;

export default collectionSlice.reducer;
