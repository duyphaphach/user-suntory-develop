import { createAction, createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';
import { getToken } from 'services/api';
import { COINBASE_KEY } from '@common//constant';

type AuthenType = {
  token: string;
  address: string;
  type: string;
  currentWallet: string;
  approveProcessing: boolean;
  accountCardano?: string;
  chainIdCardano?: number | string;
};

const initialState: AuthenType = {
  token: '',
  address: '',
  type: '',
  currentWallet: '',
  approveProcessing: false,
  accountCardano: '',
  chainIdCardano: '',
};

const hydrate = createAction<AppState>(HYDRATE);

export const authenSlice = createSlice({
  name: 'authen',
  initialState,
  reducers: {
    loginStart: (state, action: any) => ({
      ...state,
      address: '',
    }),
    loginSuccess: (state, action) => {
      getToken(action.payload?.token ? action.payload.token : '');
      return {
        ...state,
        token: action.payload.token,
        address: action?.payload?.address,
        type: 'success',
      };
    },
    logout: (state) => {
      getToken('');
      localStorage.removeItem('walletconnect');
      // clear session connect coinbase wallet in mobile
      Object.values(COINBASE_KEY).forEach((item) => localStorage.removeItem(item));
      return {
        ...initialState,
        type: 'logout',
      };
    },
    setCurrentWallet: (state, action) => {
      return {
        ...state,
        currentWallet: action.payload,
      };
    },
    setApproveStatus: (state, action) => {
      return {
        ...state,
        approveProcessing: action.payload,
      };
    },
    reset: (state) => {
      return {
        ...state,
        type: '',
      };
    },
    setAccountCardano: (state, action) => {
      state.accountCardano = action.payload.address;
    },
    setChainIdCardano: (state, action) => {
      state.chainIdCardano = action.payload.chainIdCardano;
    },
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
      };
    });
  },
});

export const {
  loginSuccess,
  loginStart,
  logout,
  setCurrentWallet,
  setApproveStatus,
  reset,
  setAccountCardano,
  setChainIdCardano,
} = authenSlice.actions;

export default authenSlice.reducer;
