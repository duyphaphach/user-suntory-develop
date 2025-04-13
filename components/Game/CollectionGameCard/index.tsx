import { useTranslation } from 'next-i18next';
import { Skeleton } from 'antd';
import { getCollectionItemType } from '@common//constant';
import ResponsiveImage from '@components//ResponsiveImage';
import DefaultBannerCollectionDark from 'public/svg/default_banner_collection_dark.svg';
import DefaultLogoCollectionDark from 'public/images/default_logo_collection_dark.png';
import EllipsisText from '@components//EllipsisText';

const CollectionGameItem = ({ item, sizes }: { item: any; sizes?: any }) => {
  const { t } = useTranslation('common');
  const { bannerUrl, logoUrl, name, type, bannerUrlL, bannerUrlM, bannerUrlS, logoUrlL, logoUrlM, logoUrlS } =
    item || {};
  const collectionTypeName = (getCollectionItemType(t) || {})[type as any];
  return (
    <div className="collection-game-card-container">
      <div className="collection-game-card" />
      <div className="collection-game-card__border" />
      <ResponsiveImage
        className="collection-game-card__banner"
        placeholder={<Skeleton.Input active />}
        src={bannerUrl || DefaultBannerCollectionDark}
        alt={name}
        sizes={sizes}
        imageUrlL={bannerUrlL}
        imageUrlM={bannerUrlM}
        imageUrlS={bannerUrlS}
        hasWrapper
      />
      <div className="collection-game-card__wrapper-logo">
        <ResponsiveImage
          className="collection-game-card__logo"
          placeholder={<Skeleton.Input active />}
          src={logoUrl || DefaultLogoCollectionDark}
          alt={name}
          sizes={sizes}
          imageUrlL={logoUrlL}
          imageUrlM={logoUrlM}
          imageUrlS={logoUrlS}
          hasWrapper
        />
      </div>
      <EllipsisText text={name} className="collection-game-card__name" />
      <div className="collection-game-card__type">{collectionTypeName}</div>
      <div className="collection-game-card__triangle-left"></div>
      <div className="collection-game-card__triangle-right"></div>
    </div>
  );
};
export default CollectionGameItem;
