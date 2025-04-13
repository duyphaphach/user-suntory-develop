import { FC, useMemo } from 'react';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { Skeleton } from 'antd';
import cx from 'classnames';

import DefaultBannerCollection from 'public/svg/default_banner_collection.svg';
import DefaultBannerCollectionDark from 'public/svg/default_banner_collection_dark.svg';
import DefaultLogoCollection from 'public/images/default_logo_collection.png';
import DefaultLogoCollectionDark from 'public/images/default_logo_collection_dark.png';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { getCollectionItemType } from '@common//constant';
import { BreakPointMax } from 'styles';
import { DEFAULT_ROWS_CONDITION, THEME_TYPE } from '@common//constant/themeSetting';
import ResponsiveImage from '@components//ResponsiveImage';
import { useAppSelector } from '@common//customHook/store';
import { selectIsDarkmode } from '@components//Header/selector';
import CollectionGameItem from '@components//Game/CollectionGameCard';
import { selectThemeType } from 'redux/config/selector';
import { selectStoreInfo } from 'redux/preference/selector';

const NFTCollectionItem: FC<any> = ({
  perRows,
  bannerUrl,
  logoUrl,
  name,
  urlCode,
  type,
  bannerUrlL,
  bannerUrlM,
  bannerUrlS,
  logoUrlL,
  logoUrlM,
  logoUrlS,
}) => {
  const { t } = useTranslation('common');
  const store = useAppSelector(selectStoreInfo);

  const isDarkmode = useAppSelector(selectIsDarkmode);
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;

  const collectionTypeName = (getCollectionItemType(t) || {})[type as any];

  const sizes = useMemo(() => {
    return `(min-width: ${BreakPointMax.desktop_max}) ${
      100 / (perRows || DEFAULT_ROWS_CONDITION.perRows)
    }vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;
  }, [perRows]);

  const item = (
    <>
      <ResponsiveImage
        className="list__item-collection__banner"
        placeholder={<Skeleton.Input active />}
        src={bannerUrl || (isDarkmode ? DefaultBannerCollectionDark : DefaultBannerCollection)}
        alt={name}
        sizes={sizes}
        imageUrlL={bannerUrlL}
        imageUrlM={bannerUrlM}
        imageUrlS={bannerUrlS}
        hasWrapper
      />
      <div className="wrapper-logo">
        <ResponsiveImage
          className="list__item-collection__logo"
          placeholder={<Skeleton.Input active />}
          src={logoUrl || (isDarkmode ? DefaultLogoCollectionDark : DefaultLogoCollection)}
          alt={name}
          sizes={sizes}
          imageUrlL={logoUrlL}
          imageUrlM={logoUrlM}
          imageUrlS={logoUrlS}
          hasWrapper
        />
      </div>
      <div className="list__item-collection__name">{name}</div>
      <div className="list__item-collection__type">{collectionTypeName}</div>
    </>
  );

  if (!urlCode) {
    return (
      <>
        {isGameTheme ? (
          <div className={cx({ [`row--${perRows}`]: perRows })}>
            <CollectionGameItem
              item={{
                bannerUrl,
                logoUrl,
                name,
                urlCode,
                type,
                bannerUrlL,
                bannerUrlM,
                bannerUrlS,
                logoUrlL,
                logoUrlM,
                logoUrlS,
              }}
            />
          </div>
        ) : (
          <div className="list__item-collection--wrap">{item}</div>
        )}
      </>
    );
  }

  return (
    <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.COLLECTION}/${urlCode}`)}>
      {isGameTheme ? (
        <a className={cx({ [`row--${perRows}`]: perRows })}>
          <CollectionGameItem
            item={{
              bannerUrl,
              logoUrl,
              name,
              urlCode,
              type,
              bannerUrlL,
              bannerUrlM,
              bannerUrlS,
              logoUrlL,
              logoUrlM,
              logoUrlS,
            }}
          />
        </a>
      ) : (
        <a className="list__item-collection--wrap">{item}</a>
      )}
    </Link>
  );
};

export default NFTCollectionItem;
