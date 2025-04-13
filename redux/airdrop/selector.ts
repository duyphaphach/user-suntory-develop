import { get } from 'lodash';
import { AppState } from 'redux/configStore';

export const selectAirdropDetail = (state: AppState) => get(state, ['AirdropSlice', 'airdropDetail']);

export const selectAOShippingInfo = (state: AppState) => get(state, ['AirdropSlice', 'shippingInfo'], {});

export const selectListAirdropLive = (state: AppState) => get(state, ['AirdropSlice', 'live'], {});

export const selectListAirdropComingSoon = (state: AppState) => get(state, ['AirdropSlice', 'comingSoon'], {});

export const selectListAirdropEnded = (state: AppState) => get(state, ['AirdropSlice', 'ended'], {});
