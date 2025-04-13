import { Spin } from 'antd';
import { useTranslation } from 'next-i18next';
import { getCollectionItemType } from '@common//constant';
import defaultImg from 'public/svg/default.png';
import LoadingIcon from '../LoadingIcon';
import { useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';
import { getBannerByTheme } from 'utils';

const CollectionDefaultItem = ({ item }: { item: any }) => {
  const { t } = useTranslation('common');
  const { bannerUrl, logoUrl, name, type } = item || {};
  const collectionTypeName = (getCollectionItemType(t) || {})[type as any];
  const themeType = useAppSelector(selectThemeType);
  return (
    <>
      <img className="list__item-collection__banner" src={getBannerByTheme(bannerUrl, themeType)} />
      <div className="wrapper-logo">
        <img className="list__item-collection__logo" src={logoUrl ? logoUrl : defaultImg} />
        {!logoUrl && <Spin size="large" indicator={<LoadingIcon />} className="list__item-collection_spin" />}
      </div>
      <div className="list__item-collection__name">{name}</div>
      <div className="list__item-collection__type">{collectionTypeName}</div>
    </>
  );
};
export default CollectionDefaultItem;
