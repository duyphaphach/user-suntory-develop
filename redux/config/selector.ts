import { createSelector } from 'reselect';
import { AppState } from 'redux/configStore';
import { getNetworkTypeInfoFromId } from 'utils';
import { selectChainId } from 'redux/preference/selector';

export const selectConfigHeader = (state: AppState): any => state.ConfigSlice?.store?.header;
export const selectConfigHighlight = (state: AppState): any => state.ConfigSlice?.store?.highlight;
export const selectConfigFooter = (state: AppState): any => state.ConfigSlice?.store?.footer;
export const selectStoreName = (state: AppState): any => state.ConfigSlice?.storeName;
export const selectLayout = (state: AppState): any => state.ConfigSlice?.layout;
export const selectConfig = (state: AppState): any => state.ConfigSlice || {};
export const selectScrollId = (state: AppState): any => state.ConfigSlice?.scrollId;
export const selectStoreNetworkInfo = createSelector(selectChainId, (networkType) =>
  getNetworkTypeInfoFromId(networkType),
);
export const selectPreviewThemeId = (state: AppState): any => state.ConfigSlice?.previewThemeId;
export const selectPreviewThemeColor = (state: AppState): any =>
  state.ConfigSlice?.themeColor || state.PreferenceSlice?.storeInfo?.themeColor;
export const selectThemeType = (state: AppState): any =>
  state.ConfigSlice?.themeType || state.PreferenceSlice?.storeInfo?.themeType;
export const selectThemeFontFamily = (state: AppState): any =>
  state.ConfigSlice?.fontFamily || state.PreferenceSlice?.storeInfo?.fontFamily;
