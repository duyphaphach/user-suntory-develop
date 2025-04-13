import { get } from 'lodash';

import { AppState } from 'redux/configStore';

export const selectBuyerContactEmail = (state: AppState) => get(state, 'profileSlice.account.contactEmail') || '';

export const selectUserInfo = (state: AppState) => get(state, 'profileSlice.account') || {};
