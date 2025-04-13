import get from 'lodash/get';
import { AppState } from 'redux/configStore';

export const selectBurnRedeemDetail = (state: AppState) => get(state, ['BurnRedeemSlice', 'burnRedeemDetail']);

export const selectListBurnRedeemLive = (state: AppState) => get(state, ['BurnRedeemSlice', 'live'], {});
export const selectListBurnRedeemComingSoon = (state: AppState) => get(state, ['BurnRedeemSlice', 'comingSoon'], {});
export const selectListBurnRedeemEnded = (state: AppState) => get(state, ['BurnRedeemSlice', 'ended'], {});

export const selectListBurnRedeemHistory = (state: any) => get(state, ['BurnRedeemSlice', 'listBurnRedeemHistory']);
