import { THEME } from './../../common/constant/index';
import { DARK_MODE } from '@common//constant';
import { get } from 'lodash';
import { parseCookies } from 'nookies';
import { getIsActivated } from 'utils';
import { THEME_TYPE } from '@common//constant/themeSetting';

export const selectIsDarkmode = (state: any) => {
  const cookieTheme = parseCookies()[THEME];
  const isUnlockTheme = getIsActivated(get(state, 'PreferenceSlice.storeInfo.isUnlockTheme'));
  const themeType = get(state, 'ConfigSlice.themeType') || get(state, 'PreferenceSlice.storeInfo.themeType');
  const { disabledSwitchMode, mode: currentTheme } = get(state, 'DarkModeSlice') || {};

  if (themeType === THEME_TYPE.GAME_THEME) {
    return true;
  }

  if (disabledSwitchMode) {
    return isUnlockTheme && currentTheme === DARK_MODE;
  }

  return isUnlockTheme && (cookieTheme || currentTheme) === DARK_MODE;
};

export const selectCurrentTheme = (state: any) => state.DarkModeSlice?.mode;
export const selectIsDisabledSwitchMode = (state: any) => state.DarkModeSlice?.disabledSwitchMode;
