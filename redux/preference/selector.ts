import { BETA_FEATURE, COIN, THEME } from './../../common/constant/index';
import { parseCookies } from 'nookies';
import { get } from 'lodash';

import { FEATURE_RESELL, STAKING_STATUS } from '@common//constant';
import { AppState } from 'redux/configStore';
import { getIsActivated } from 'utils';
import { getIsCardanoChain } from 'utils/cardano';

export const selectPublishStatus = (state: AppState): any => state.PreferenceSlice?.publishStatus;
export const selectUserInputPassword = (state: AppState): any => state.PreferenceSlice?.currentPassword;
export const selectIsShowStorePublishButton = (state: AppState): any => state.PreferenceSlice?.showStorePublishButton;
export const selectStoreInfo = (state: AppState) => state.PreferenceSlice?.storeInfo || {};
export const selectIsStoreClose = (state: AppState) => state.PreferenceSlice?.isCloseStore;
export const selectChainId = (state: AppState) => state.PreferenceSlice?.storeInfo?.networkType;
export const selectStoreFee = (state: AppState): any => state.PreferenceSlice?.storeInfo?.storeFee;
export const selectStoreDomain = (state: AppState): any => state.PreferenceSlice?.storeInfo?.domain;
export const selectStoreUrl = (state: AppState): any =>
  `${process.env.NEXT_PUBLIC_HTTP_PREFIX}${state.PreferenceSlice?.storeInfo?.domain}`;
// export const selectIsUnlockResell = (state: AppState) => {
//   const isUnlockResellStatus = get(state, 'PreferenceSlice.storeInfo.isUnlockResell');
//   return isUnlockResellStatus === STAKING_STATUS.ACTIVE || isUnlockResellStatus === STAKING_STATUS.DEACTIVE_PROCESSING;
// };
// export const selectIsUnlockTokenCustomize = (state: AppState) => {
//   const isUnlockTokenCustomizeStatus = get(state, 'PreferenceSlice.storeInfo.isUnlockTokenCustomize');
//   return isUnlockTokenCustomizeStatus === STAKING_STATUS.ACTIVE;
// };
// export const selectIsDeactivateResellProcessing = (state: AppState) =>
//   get(state, 'PreferenceSlice.storeInfo.isUnlockResell') === STAKING_STATUS.DEACTIVE_PROCESSING;
export const selectFeatureResellId = (state: AppState) => {
  const listFeature = get(state, 'PreferenceSlice.storeInfo.listFeature');
  return (listFeature || []).find((item: any) => item.featureName === FEATURE_RESELL.NAME)?._id;
};
// export const selectIsUnlockDarkmode = (state: AppState) => {
//   return getIsActivated(get(state, 'PreferenceSlice.storeInfo.isUnlockTheme'));
// };

export const selectDefaultTheme = (state: AppState) => {
  return get(state, 'PreferenceSlice.storeInfo.defaultTheme');
};
export const selectStoreRebrandable = (state: any) => {
  return state.PreferenceSlice?.storeInfo?.betaFeature?.[BETA_FEATURE.REBRANDABLE] || false;
};

export const selectStoreNetworkAddress = (state: AppState) => get(state, 'PreferenceSlice.storeInfo.networkAddress');
export const selectStorePayoutAddress = (state: AppState) => get(state, 'PreferenceSlice.storeInfo.payoutAddress');
export const selectIsUnlockResell = (state: AppState) => true;
export const selectIsUnlockTokenCustomize = (state: AppState) => true;
export const selectIsUnlockDarkmode = (state: AppState) => true;
export const selectIsDeactivateResellProcessing = (state: AppState) => false;

// export const selectServiceFee: any = (coin: string) => (state: AppState) => {
//   const isN1Token = coin === COIN.nftify.key;
//   return (
//     get(state, ['PreferenceSlice', 'storeInfo', 'subscriptionData', 'serviceFee', isN1Token ? 'n1Fee' : 'other']) || 0
//   );
// };
export const selectStorePlanString = (state: any): string =>
  get(state, 'PreferenceSlice.storeInfo.packageType')?.toString();

export const selectBCData = (state: AppState): string => {
  const bcActive = get(state, 'PreferenceSlice.storeInfo.betaFeature.bcActive');
  if (bcActive) {
    return get(state, 'PreferenceSlice.storeInfo.betaFeature.bcData');
  }
  return '';
};

export const selectIsCardanoChain = (state: any) => {
  return getIsCardanoChain(state.PreferenceSlice?.storeInfo?.networkType);
};

export const selectHaveFilterMetadata = (state: any) => {
  return !!get(state, ['PreferenceSlice', 'storeInfo', 'betaFeature', BETA_FEATURE.FILTER_METADATA]);
};
