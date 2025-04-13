import { createAction, createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';

const initialState = {
  publishStatus: {},
  currentPassword: '',
  showStorePublishButton: false,
  storeInfo: {},
  isCloseStore: false,
};

const hydrate = createAction<AppState>(HYDRATE);

export const preferenceSlice = createSlice({
  name: 'preference',
  initialState,
  reducers: {
    getPreferenceStart: (state) => {
      return {
        ...state,
      };
    },
    getPreferenceSuccess: (state, { payload }) => {
      const { publishStatus } = payload;
      return {
        ...state,
        publishStatus: { ...state.publishStatus, ...publishStatus },
      };
    },
    getPreferenceFailed: (state) => ({
      ...state,
      publishStatus: { status: true },
    }),
    setCurrentPassword: (state, { payload }) => ({
      ...state,
      currentPassword: payload || '',
    }),
    setStorePublishButton: (state, { payload }) => ({
      ...state,
      showStorePublishButton: payload,
    }),
    getStoreInfoStart: (state, action) => ({
      ...state,
    }),
    getStoreInfoSuccess: (state, { payload }) => ({
      ...state,
      storeInfo: { ...payload },
    }),
    getStoreInfoFailed: (state) => ({
      ...state,
      storeInfo: {},
    }),
    verifyPassword: (state, action) => ({ ...state }),
    getCloseStoreStatusSuccess: (state, { payload }) => ({ ...state, isCloseStore: payload }),
    updateStoreInfo: (state, { payload }) => ({
      ...state,
      storeInfo: {
        ...state.storeInfo,
        ...payload,
      },
    }),
    addSubscribeEmailStart: (state, action) => ({ ...state }),
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        publishStatus: action.payload['PreferenceSlice'].publishStatus,
        currentPassword: action.payload['PreferenceSlice'].currentPassword,
        showStorePublishButton: action.payload['PreferenceSlice'].showStorePublishButton,
        storeInfo: { ...action.payload['PreferenceSlice'].storeInfo },
        isCloseStore: action.payload['PreferenceSlice'].isCloseStore,
      };
    });
  },
});

export const {
  getPreferenceStart,
  getPreferenceSuccess,
  getPreferenceFailed,
  setCurrentPassword,
  setStorePublishButton,
  getStoreInfoStart,
  getStoreInfoSuccess,
  getStoreInfoFailed,
  verifyPassword,
  getCloseStoreStatusSuccess,
  updateStoreInfo,
  addSubscribeEmailStart,
} = preferenceSlice.actions;

export default preferenceSlice.reducer;
