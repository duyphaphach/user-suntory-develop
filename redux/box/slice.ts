import { NOT_FOUND } from '@common//constant';
import { createAction, createSlice } from '@reduxjs/toolkit';
import { get } from 'lodash';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';

type BoxState = {
  box: any;
  shippingInfo: {
    agreeToReceive: boolean;
    info: {};
  };
  listBox: any;
  listMyBox: {};
  boxEvent: any;
  listBoxEvent: any;
};

const initialState: BoxState = {
  box: {},
  shippingInfo: {
    agreeToReceive: false,
    info: {},
  },
  listBox: {},
  listMyBox: {},
  boxEvent: {},
  listBoxEvent: {},
};

const hydrate = createAction<AppState>(HYDRATE);

export const boxSlice = createSlice({
  name: 'box',
  initialState,
  reducers: {
    getBoxDetailStart: (state, action) => ({
      ...state,
    }),
    getBoxDetailSuccess: (state, action) => {
      const { data, urlCode } = action.payload;
      return {
        ...state,
        box: {
          [urlCode]: data,
        },
      };
    },
    getBoxDetailFailed: (state, action) => {
      const { urlCode } = action.payload;
      return {
        ...state,
        nft: {
          [urlCode]: NOT_FOUND,
        },
      };
    },
    verifyWhiteListStart: (state, action) => ({
      ...state,
    }),
    updateShippingInfoSuccess: (state, action) => ({
      ...state,
      shippingInfo: {
        agreeToReceive: action.payload.agreeToReceive,
        info: action.payload.info,
      },
    }),
    getBuyTempDataStart: (state, action) => ({
      ...state,
    }),
    getListBoxStart: (state, action) => ({
      ...state,
    }),
    getListBoxSuccess: (state, action) => {
      return {
        ...state,
        listBox: action.payload,
      };
    },
    getMyBoxStart: (state, action) => ({
      ...state,
      listMyBox: {
        ...state.listMyBox,
        searchLimit: action.payload.limit,
      },
    }),
    getMyBoxSuccess: (state, action) => ({
      ...state,
      listMyBox: action.payload,
    }),

    getBoxEventDetailStart: (state, action) => ({
      ...state,
    }),
    getBoxEventDetailSuccess: (state, action) => {
      const { data, id } = action.payload;
      return {
        ...state,
        boxEvent: {
          [id]: data,
        },
      };
    },
    getBoxEventDetailFailed: (state, action) => {
      const { id } = action.payload;
      return {
        ...state,
        boxEvent: {
          [id]: NOT_FOUND,
        },
      };
    },
    getListBoxEventStart: (state, action) => ({
      ...state,
    }),
    getListBoxEventSuccess: (state, action) => {
      return {
        ...state,
        listBoxEvent: action.payload,
      };
    },
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        box: {
          ...state?.box,
          ...get(action, 'payload.BoxSlice.box'),
        },
        boxEvent: {
          ...state?.boxEvent,
          ...get(action, 'payload.BoxSlice.boxEvent'),
        },
      };
    });
  },
});

export const {
  getBoxDetailStart,
  getBoxDetailSuccess,
  getBoxDetailFailed,
  verifyWhiteListStart,
  updateShippingInfoSuccess,
  getBuyTempDataStart,
  getListBoxStart,
  getListBoxSuccess,
  getMyBoxStart,
  getMyBoxSuccess,
  getBoxEventDetailStart,
  getBoxEventDetailSuccess,
  getBoxEventDetailFailed,
  getListBoxEventStart,
  getListBoxEventSuccess,
} = boxSlice.actions;

export default boxSlice.reducer;
