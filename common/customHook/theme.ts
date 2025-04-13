import { useState, useEffect } from 'react';
import { isArray, orderBy } from 'lodash';
import {
  ALIGN_RULE_VAL,
  COLOR_VARIABLE,
  DEFAULT_ROWS_CONDITION,
  PRODUCT_DISPLAY_TYPE,
  THEME_TYPE,
} from '../constant/themeSetting';
import { useAppSelector } from './store';
import { selectPreviewThemeColor, selectThemeFontFamily, selectThemeType } from 'redux/config/selector';
import { getThemeColor } from 'utils/theme';
import { selectIsDarkmode } from '@components//Header/selector';

export const useItemDisplay = (setting: any) => {
  const [displayType, setDisplayType] = useState('');
  const [rowsRenderCondition, setRowsRenderCondition] = useState<any>({});
  const [isHideImage, setIsHideImage] = useState<boolean>(false);

  useEffect(() => {
    const { display, condition, isHideImage } = setting || {};

    setDisplayType(display || PRODUCT_DISPLAY_TYPE.GRID);
    setRowsRenderCondition(condition || DEFAULT_ROWS_CONDITION);
    setIsHideImage(isHideImage || false);
  }, [setting]);

  const getParams = (params: any, condition: any) => {
    const { rows, perRows } = condition || DEFAULT_ROWS_CONDITION;
    const defaultParams = { limit: rows * perRows };

    return {
      ...defaultParams,
      ...params,
    };
  };

  return {
    displayType,
    rowsRenderCondition,
    setRowsRenderCondition,
    getParams,
    isHideImage,
  };
};

export const useSettingHeader = (setting: any) => {
  const [headerTitle, setTitle] = useState<any>();
  const [isAlignMiddle, setIsAlignMiddle] = useState(false);

  useEffect(() => {
    const { title, position } = setting || {};

    setTitle(title);
    setIsAlignMiddle(position === ALIGN_RULE_VAL.center);
  }, [setting]);

  return {
    title: headerTitle,
    isAlignMiddle,
  };
};

export const useCheckboxCollectionSection = (
  previewMode: any,
  sectionConfig: any,
  getDefaultData: (condition: any) => any,
  listData: any,
  itemDisplay: any,
) => {
  const [itemRenderList, setItemRenderList] = useState<any[]>([]);
  const [defaultList, setDefaultList] = useState<any[]>([]);
  const [listOrder, setListOrder] = useState<any[]>([]);

  const { getItems, itemDataList, setItemDataList, draftList } = listData;
  const { setRowsRenderCondition, getParams } = itemDisplay;

  useEffect(() => {
    const { value } = sectionConfig || {};
    const { value: settingValue, condition } = value || {};
    const { rows, perRows } = condition || DEFAULT_ROWS_CONDITION;
    let itemOrder: any[] = [];

    if (isArray(value)) {
      //Is default checkbox selection section (doesn't have rows and per rows)
      setListOrder(value);
      itemOrder = value;
    } else {
      setListOrder(settingValue);
      itemOrder = settingValue;
    }

    if (condition && Object.keys(condition).length) {
      setRowsRenderCondition(condition);
    }

    const paramSearch = getParams(
      { objectIds: itemOrder ? itemOrder?.join(', ') : '', sortField: 'name', sortType: 1 },
      condition,
    );

    if (itemOrder && itemOrder.length) {
      if (!previewMode) {
        getItems(paramSearch);
      }
    }

    if (previewMode) {
      if (itemOrder && itemOrder.length) {
        const isUserSelectNewItem = itemOrder.some((id: string) => !draftList[id]);

        setDefaultList([]);
        if (!!isUserSelectNewItem) {
          getItems(paramSearch);
        } else {
          const selectedItems: any = [];
          itemOrder.slice(0, rows * perRows).forEach((id: string) => {
            selectedItems.push(draftList[id]);
          });

          const sortedSelectedItems = orderBy(selectedItems, [(item) => item.name.toLowerCase()]);

          setItemDataList(sortedSelectedItems);
        }
      } else {
        setDefaultList(getDefaultData(condition));
      }
    }
  }, [previewMode, sectionConfig]);

  useEffect(() => {
    let allItem: any = [];
    let itemsDisplayValue: any = [];

    if (listOrder?.length && itemDataList?.length) {
      allItem = [...itemDataList];
    }

    itemsDisplayValue = [...defaultList, ...allItem];
    setItemRenderList(itemsDisplayValue);
  }, [defaultList, itemDataList, listOrder]);

  return { itemRenderList };
};

export const useThemeColor = () => {
  const themeColor = useAppSelector(selectPreviewThemeColor);
  const themeFontFamily = useAppSelector(selectThemeFontFamily);

  useEffect(() => {
    const themeColorElement = document.querySelector('#theme-color');

    if (themeColorElement) {
      themeColorElement.innerHTML = getThemeColor(themeColor?.light, themeColor?.dark, themeFontFamily?.family);
    }
  }, [themeColor, themeFontFamily?.family]);
};

export const useSectionBgColor = (data: any) => {
  const themeType = useAppSelector(selectThemeType);
  const isDarkMode = useAppSelector(selectIsDarkmode);
  const [color, setColor] = useState('');

  const sectionBgColorDark = data?.[COLOR_VARIABLE.SECTION_BG_COLOR_DARK];
  const sectionBgColorLight = data?.[COLOR_VARIABLE.SECTION_BG_COLOR_LIGHT];

  useEffect(() => {
    if (themeType === THEME_TYPE.DEFAULT) {
      const newColor = isDarkMode ? sectionBgColorDark : sectionBgColorLight;
      setColor(newColor);
    }
  }, [themeType, isDarkMode, sectionBgColorDark, sectionBgColorLight]);

  return color;
};
