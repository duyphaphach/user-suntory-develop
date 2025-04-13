import { LIGHT_MODE } from '@common//constant';
import { DEFAULT_LAYOUT } from '@common//constant/themeSetting';
import { createAction, createSlice } from '@reduxjs/toolkit';
import { isArray, isEmpty, set, get, find } from 'lodash';
import { HYDRATE } from 'next-redux-wrapper';
import { AppState } from 'redux/configStore';

export type InitialState = {
  store: any;
  highlight: any;
  sort: any;
  category: any;
  storeName: any;
  chainId: any;
  layout: any[];
  scrollId: string;
  defaultTheme: string;
  previewThemeId: string;
  themeFont: string;
  fontFamily: any;
};
const initialState: InitialState = {
  store: {},
  highlight: {},
  sort: {},
  category: {},
  storeName: '',
  chainId: '',
  layout: [],
  scrollId: '',
  defaultTheme: '',
  previewThemeId: '',
  themeFont: '',
  fontFamily: {},
};

const hydrate = createAction<AppState>(HYDRATE);

export const configSlice = createSlice({
  name: 'configSlice',
  initialState,
  reducers: {
    getConfigStart: (state, action) => ({
      ...state,
    }),
    getConfigSuccess: (state, { payload }) => ({
      ...state,
      ...payload,
      storeName: payload?.storeName || 'Store Name',
      layout: payload?.layout,
    }),
    getConfigFailed: (state, { payload }) => {
      const { store } = payload;
      return {
        ...state,
        store,
        layout: DEFAULT_LAYOUT,
      };
    },
    getRawConfigStart: (state, action) => ({
      ...state,
    }),
    setScrollToSection: (state, { payload }) => ({
      ...state,
      scrollId: payload,
    }),
    setPreviewThemeId: (state, action) => ({
      ...state,
      previewThemeId: action.payload.previewThemeId,
    }),
    updateConfig: (state, { payload }) => {
      const { key, data, type } = payload;
      const configKeyPath = key.split('-').join('.components.');
      const configTypePath = type.split('-').join('.');

      if (isArray(data) || isEmpty(data)) {
        if (configTypePath) {
          //Update fields inside of config
          set(state, `${configTypePath}.${configKeyPath}`, data);
        } else {
          //Add, delete, reorder layout
          set(state, `${configKeyPath}`, data);
        }
      } else {
        const configData = get(state, configTypePath);

        //Update layout config
        if (isArray(configData)) {
          Object.entries(data).forEach(([keyData, value]) => {
            set(find(configData, { sectionId: configKeyPath }), keyData, value);
          });
        } else {
          Object.entries(data).forEach(([keyData, value]) => {
            set(state, `${configTypePath}.${configKeyPath}.${keyData}`, value);
          });
        }
      }
    },
    updateThemeColor: (state, action: any) => {
      const { mode, key, value } = action?.payload || {};
      set(state, ['themeColor', mode, key], value);
    },
    updateThemeFontFamily: (state, action: any) => {
      const { value } = action?.payload || {};
      state.fontFamily = value;
    },
  },
  extraReducers(builder) {
    builder.addCase(hydrate, (state, action) => {
      return {
        ...state,
        previewThemeId: state.previewThemeId || action.payload?.ConfigSlice?.previewThemeId,
      };
    });
  },
});

export const {
  getConfigStart,
  getConfigSuccess,
  getConfigFailed,
  getRawConfigStart,
  updateConfig,
  setScrollToSection,
  setPreviewThemeId,
  updateThemeColor,
  updateThemeFontFamily,
} = configSlice.actions;

export default configSlice.reducer;
