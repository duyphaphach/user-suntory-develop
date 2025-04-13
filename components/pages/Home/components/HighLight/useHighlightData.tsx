import { useState, useEffect } from 'react';
import { useTranslation } from 'next-i18next';

import { defaultData } from 'redux/layout/defaultData';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { getHighlightData } from 'redux/home-data/slice';
import { selectIsDarkmode } from '@components//Header/selector';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';

export const useHighlightData = (previewMode: boolean, displayLayout?: string) => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const isDarkmode = useAppSelector(selectIsDarkmode);

  const [highlightItems, setHighlightItems] = useState([]);
  const [objectIds, setObjectIds] = useState('');

  useEffect(() => {
    if (!objectIds) {
      if (previewMode) {
        getHighlightPreview();
      }
    }
  }, [objectIds, isDarkmode, previewMode]);

  const getHighlightPreview = () => {
    setHighlightItems(defaultData(t, isDarkmode, displayLayout, isGameTheme) as any);
  };

  const getHighlightFailed = () => {
    setHighlightItems([]);
  };

  const getHighlightItems = async (params: any) => {
    const { highlightOrder } = params;
    const objectIds = Object.values(highlightOrder)
      .reduce<any>((acc: any, cur: any) => {
        return [(acc = cur?._id ? [...acc, cur._id] : [...acc])];
      }, [])
      .join(', ');

    setObjectIds(objectIds);

    if (!objectIds) {
      if (previewMode) {
        getHighlightPreview();
      } else {
        getHighlightFailed();
      }
    } else {
      dispatch(
        getHighlightData({
          params: { objectIds },
          callback: (response: any) => {
            if (!response) {
              getHighlightFailed();
              return;
            }

            if (response?.meta?.code === 0) {
              const showItems = response?.data.records.filter((item: any) => item.show);
              setHighlightItems(showItems);
            } else {
              getHighlightFailed();
            }
          },
        }),
      );
    }
  };

  return { highlightItems, getHighlightFailed, getHighlightPreview, getHighlightItems };
};
