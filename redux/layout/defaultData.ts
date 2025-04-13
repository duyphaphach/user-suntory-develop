import { DISPLAY_LAYOUT } from './../../common/constant/index';
import { SELL_STATUS } from '@common//constant';
import { TFunction } from 'next-i18next';

import PreviewMain from 'public/images/preview-main.png';
import PreviewMainDark from 'public/images/preview-main-dark.png';
import PreviewSub from 'public/images/preview-sub.png';
import PreviewSubDark from 'public/images/preview-sub-dark.png';

export const defaultData = (t: TFunction, isDarkmode: boolean, displayLayout?: string, isGameTheme?: any) => {
  const isStepLayout = displayLayout === DISPLAY_LAYOUT.STEP;
  const mainNoDataImageUrl = isDarkmode ? PreviewMainDark : PreviewMain;
  const subNoDataImageUrl = isStepLayout
    ? mainNoDataImageUrl
    : isGameTheme
    ? PreviewMainDark
    : isDarkmode
    ? PreviewSubDark
    : PreviewSub;
  return [
    {
      imageUrl: mainNoDataImageUrl,
      name: `${t('common.item_name')} 1`,
      categoriesId: [
        {
          _id: 'Category 1',
          name: t('home.category_default', {
            number: '1',
          }),
        },
        {
          _id: 'Category 2',
          name: t('home.category_default', {
            number: '2',
          }),
        },
        {
          _id: 'Category 3',
          name: t('home.category_default', {
            number: '3',
          }),
        },
      ],
      numberOfCopies: 0,
      availableOfCopies: 0,
      price: 0,
      sellOrder: {
        offerMode: true,
        price: 0,
        exchangeRate: 1,
        currencyKey: 'nftify',
        currencyName: 'N1',
      },
      status: SELL_STATUS.ON_SALE,
      sellStatus: SELL_STATUS.ON_SALE,
      description: t('home.product_description'),
      isNodata: true,
    },
    {
      imageUrl: subNoDataImageUrl,
      name: `${t('common.item_name')} 2`,
      numberOfCopies: 0,
      availableOfCopies: 0,
      sellOrder: {
        price: 0,
        currencyName: 'N1',
        exchangeRate: 1,
        usdPrices: 0,
      },
      status: SELL_STATUS.ON_SALE,
      sellStatus: SELL_STATUS.ON_SALE,
      isNodata: true,
    },
    {
      imageUrl: subNoDataImageUrl,
      name: `${t('common.item_name')} 3`,
      numberOfCopies: 0,
      availableOfCopies: 0,
      sellOrder: {
        price: 0,
        currencyName: 'N1',
        exchangeRate: 1,
        usdPrices: 0,
      },
      status: SELL_STATUS.ON_SALE,
      sellStatus: SELL_STATUS.ON_SALE,
      isNodata: true,
    },
  ];
};
