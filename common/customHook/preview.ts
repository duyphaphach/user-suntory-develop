import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';

import { useAppSelector } from './store';
import { useAppDispatch } from '@common//customHook/store';
import { setPreviewMode } from 'redux/preview/slice';
import { ACTION_THEME_SETTING, THEME_SETTING_ITEM } from '../constant/customize';
import {
  getConfigStart,
  getRawConfigStart,
  setScrollToSection,
  updateConfig,
  setPreviewThemeId,
  updateThemeColor,
  updateThemeFontFamily,
} from 'redux/config/slice';
import { selectPreviewMode } from 'redux/preview/selector';
import { WEB_URL, handleDynamicUrl } from '../constant/url';
import { initMode } from '@components//Header/slice';
import { updateStoreInfo } from 'redux/preference/slice';
import { selectPreviewThemeId, selectThemeFontFamily } from 'redux/config/selector';
import { getIsInIframe } from 'utils';
import { selectStoreInfo } from 'redux/preference/selector';

const loadFont = (url: string) => {
  // the 'fetch' equivalent has caching issues
  const xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.onreadystatechange = () => {
    if (xhr.readyState == 4 && xhr.status == 200) {
      let css = xhr.responseText;
      css = css.replace(/}/g, 'font-display: swap; }');

      const head = document.getElementsByTagName('head')[0];
      const style = document.createElement('style');
      style.appendChild(document.createTextNode(css));
      head.appendChild(style);
    }
  };
  xhr.send();
};

export const SCROLL_OFFSET = 150;

export const handleScroll = (id: string) => {
  if (id === THEME_SETTING_ITEM.HEADER.sectionId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id)?.offsetTop;
  if (el) {
    window.scrollTo({
      top: el - SCROLL_OFFSET,
      behavior: 'smooth',
    });
  }
};

export const usePreviewMode = (): void => {
  const router = useRouter();
  const { locale, asPath } = router;

  const dispatch = useAppDispatch();

  const [isIframe, setIsIframe] = useState<any>(null);
  const store = useAppSelector(selectStoreInfo);
  const previewMode = useAppSelector(selectPreviewMode);
  const previewThemeId = useAppSelector(selectPreviewThemeId);
  const themeFontFamily = useAppSelector(selectThemeFontFamily);

  const storeUrl = process.env.NEXT_PUBLIC_STORE_URL || '';

  const handleChangeUrl = (pathname: string) => {
    router.push(handleDynamicUrl(store?.domain, pathname), undefined, { locale });
  };

  const handleUpdateConfig = (config: any) => {
    dispatch(updateConfig(config));
  };

  const handleMessage = (message: any) => {
    switch (message.action) {
      case ACTION_THEME_SETTING.SCROLL: {
        handleScroll(message.sectionId);
        break;
      }
      case ACTION_THEME_SETTING.CHANGE_URL: {
        handleChangeUrl(message.url);
        break;
      }
      case ACTION_THEME_SETTING.UPDATE_CONFIG: {
        handleUpdateConfig({
          key: message.key,
          data: message.data,
          type: message.type,
        });
        break;
      }
      case ACTION_THEME_SETTING.UPDATE_SECTION: {
        dispatch(setScrollToSection(message.sectionId));
        break;
      }
      case ACTION_THEME_SETTING.CHANGE_THEME: {
        dispatch(initMode(message.theme));
        dispatch(
          updateStoreInfo({
            isUnlockTheme: message.isUnlockTheme,
            defaultTheme: message.theme,
          }),
        );
        break;
      }
      case ACTION_THEME_SETTING.CHANGE_COLOR: {
        dispatch(
          updateThemeColor({
            mode: message.mode,
            key: message.key,
            value: message.value,
          }),
        );
        break;
      }
      case ACTION_THEME_SETTING.CHANGE_FONT: {
        dispatch(
          updateThemeFontFamily({
            value: message.value,
          }),
        );
        break;
      }
    }
  };

  const detectIsIframe = () => {
    const isInIframe = getIsInIframe();
    setIsIframe(!!isInIframe);
    if (previewMode && !isInIframe) {
      // if this page is not in iframe

      dispatch(setPreviewMode(false));
      router.push(WEB_URL.HOME, WEB_URL.HOME, { locale });
      return;
    }
  };

  useEffect(() => {
    detectIsIframe();
    if (previewMode) {
      window.parent?.postMessage(
        { action: ACTION_THEME_SETTING.CHANGE_URL, url: router.pathname, asPath: router.asPath },
        storeUrl,
      );
    }
  }, [previewMode, router.pathname, asPath]);

  useEffect(() => {
    if (previewMode && themeFontFamily?.family && !themeFontFamily?.isDefault) {
      loadFont(
        `https://fonts.googleapis.com/css2?family=${themeFontFamily?.family?.split(' ').join('+')}&display=swap`,
      );
    }
  }, [themeFontFamily?.family, previewMode]);

  useEffect(() => {
    if (isIframe === true) {
      dispatch(getRawConfigStart({ previewThemeId }));
    } else if (isIframe === false) {
      dispatch(getConfigStart({}));
      if (previewThemeId) {
        // for case user enter previewThemeId in browser => redirect to publish theme
        dispatch(setPreviewThemeId({ previewThemeId: null }));
        router.replace('/');
      }
    }
  }, [isIframe]);

  useEffect(() => {
    detectIsIframe();
    const isInIframe = getIsInIframe();
    if (isInIframe) {
      window.parent?.postMessage({ init: true }, storeUrl);
    }

    const handler = (event: any) => {
      // IMPORTANT: check the origin of the data!
      const isMessageFromStoreDomain = storeUrl.startsWith(event.origin);
      // TODO: phair bo comment
      if (isMessageFromStoreDomain && storeUrl) {
        // The data was sent from your site.
        // Data sent with postMessage is stored in event.data:
        const message = event?.data;
        if (message?.previewMode) {
          dispatch(setPreviewMode(true));
        }
        handleMessage(message);
      } else {
        // The data was NOT sent from your site!
        // Be careful! Do not use it. This else branch is
        // here just for clarity, you usually shouldn't need it.
        return;
      }
    };

    window.addEventListener('message', handler);
    return () => {
      window.removeEventListener('message', handler);
    };
  }, [previewMode]);
};

export default usePreviewMode;
