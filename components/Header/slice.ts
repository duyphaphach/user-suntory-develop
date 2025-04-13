import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setCookie } from 'nookies';
import Router from 'next/router';

import { LIGHT_MODE, DARK_MODE, THEME } from 'common/constant';
import { NO_THEME_URLS } from '@common//constant/url';

export interface DarkMode {
  mode: typeof LIGHT_MODE | typeof DARK_MODE;
  disabledSwitchMode: boolean;
}

const initialState: DarkMode = {
  mode: LIGHT_MODE,
  disabledSwitchMode: true,
};

const changeTheme = (key: string, data: string, previewMode?: boolean): void => {
  const pageNotHaveConfig = NO_THEME_URLS.includes(Router.pathname);
  if (!previewMode && !pageNotHaveConfig) {
    setCookie(null, key, data, { path: '/' });
  }

  document.body.classList.remove(LIGHT_MODE);
  document.body.classList.remove(DARK_MODE);
  document.body.classList.add(data);
};

export const darkModeSlice = createSlice({
  name: 'darkMode',
  initialState,
  reducers: {
    changeMode: (state, action) => {
      if (state.mode === LIGHT_MODE) {
        changeTheme(THEME, DARK_MODE, action.payload);
        state.mode = DARK_MODE;
      } else {
        changeTheme(THEME, LIGHT_MODE, action.payload);
        state.mode = LIGHT_MODE;
      }
    },
    initMode: (state, action: PayloadAction<any>) => {
      const { payload } = action;
      const theme = [LIGHT_MODE, DARK_MODE];

      if (!payload || theme.indexOf(payload) === -1) {
        changeTheme(THEME, state.mode, true);
      } else {
        changeTheme(THEME, payload, true);
        state.mode = payload;
      }
    },
    setIsDisableThemeButton: (state, action: PayloadAction<any>) => {
      state.disabledSwitchMode = action.payload;
    },
  },
});

export const { changeMode, initMode, setIsDisableThemeButton } = darkModeSlice.actions;

export default darkModeSlice.reducer;
