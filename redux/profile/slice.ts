import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  account: {},
  addressWallet: '',
};

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    getAccountStart: (state) => {
      return {
        ...state,
      };
    },
    getAccountSuccess: (state, action) => {
      return {
        ...state,
        account: action.payload.data,
      };
    },
    getAccountFailed: (state, action) => ({
      ...state,
    }),
    updateAccountStart: (state, action) => {
      return {
        ...state,
      };
    },
    updateAccountSuccess: (state, action) => {
      return {
        ...state,
        account: action.payload.data,
      };
    },
    updateAccountFailed: (state, action) => ({
      ...state,
    }),

    skipUpdateAccountStart: (state, action) => {
      return {
        ...state,
      };
    },

    skipUpdateAccountSuccess: (state) => {
      return {
        ...state,
        account: {
          ...state.account,
          buyerFirstUpdate: false,
        },
      };
    },
    getAddressWallet: (state, action) => ({
      ...state,
      addressWallet: action.payload,
    }),
  },
});

export const {
  getAccountStart,
  getAccountSuccess,
  getAccountFailed,
  updateAccountStart,
  updateAccountSuccess,
  updateAccountFailed,
  skipUpdateAccountStart,
  skipUpdateAccountSuccess,
  getAddressWallet,
} = profileSlice.actions;

export default profileSlice.reducer;
