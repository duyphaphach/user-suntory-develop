import cx from 'classnames';
import { Typography } from 'antd';

import { DEFAULT_ROWS_CONDITION } from '@common//constant/themeSetting';
import EllipsisText from '@components//EllipsisText';
import NftGameCard from '@components//Game/NftGameCard';
import NftCardBidInfo from '@components//ListItem/NftCardBidInfo';
import RenderEditionText from '@components//ListItem/RenderEditionText';
import RenderPriceInfo from '@components//ListItem/RenderPriceInfo';
import CountDown from '@components//pages/nft/Bid/BidInfo/CountDown';
import ResponsiveImage from '@components//ResponsiveImage';
import ViewPlay from '../ViewPlay';
import { BreakPointMax } from 'styles';
import { NFT_FORMAT } from '@common//constant';
import { memo } from 'react';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';

const { Title, Paragraph } = Typography;

const ProductContent = ({
  imageUrl,
  isDarkmode,
  defaultImgDark,
  defaultImg,
  perRows,
  isGameTheme,
  item,
  isOnAuction,
  updateEventStatus,
  price,
  bidEventStatus,
  fileType,
  urlCode,
  imageUrlS,
  imageUrlM,
  imageUrlL,
  sellOrder,
  isHighlight,
  hasHighestBid,
  name,
  customRenderCardInfo,
  noBackground,
}: {
  imageUrl: string;
  isDarkmode: boolean;
  defaultImgDark: string;
  defaultImg: string;
  perRows: number;
  isGameTheme: boolean;
  item: any;
  isOnAuction: boolean;
  updateEventStatus: any;
  price: string | number;
  bidEventStatus: number;
  fileType: string;
  urlCode: string;
  imageUrlS: string;
  imageUrlM: string;
  imageUrlL: string;
  sellOrder: any;
  isHighlight?: boolean;
  hasHighestBid: boolean;
  name: string;
  customRenderCardInfo?: any;
  noBackground?: boolean;
}) => {
  const imgUrl = imageUrl ? imageUrl : isDarkmode ? defaultImgDark : defaultImg;
  const sizes = `(min-width: ${BreakPointMax.desktop_max}) ${
    100 / (perRows || DEFAULT_ROWS_CONDITION.perRows)
  }vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;

  const renderCardInfo = () => {
    if (customRenderCardInfo) {
      return customRenderCardInfo;
    } else
      return isOnAuction ? (
        <NftCardBidInfo updateEventStatus={updateEventStatus} item={item} isHighlight={isHighlight} />
      ) : (
        <div className="nft-info">
          <Title className="collection__title">
            <EllipsisText text={name} />
          </Title>
          <Paragraph className="collection__edition">
            <RenderEditionText item={item} />
          </Paragraph>
          <RenderPriceInfo item={item} hasHighestBid={hasHighestBid} price={price} />
        </div>
      );
  };

  return (
    <>
      {isGameTheme ? (
        <NftGameCard
          item={item}
          sizes={sizes}
          isOnAuction={isOnAuction}
          updateEventStatus={updateEventStatus}
          price={price}
          bidEventStatus={bidEventStatus}
          customRenderCardInfo={customRenderCardInfo}
        />
      ) : (
        <div className="collection__image--wrap">
          {fileType && [NFT_FORMAT.VIDEO, NFT_FORMAT.AUDIO].includes(fileType) && <ViewPlay />}
          <div
            className={cx('collection__image', {
              preview: !imageUrl,
            })}
          >
            {!noBackground && imageUrl && urlCode && (
              <>
                <ResponsiveImage
                  className={'nft-preview__bg'}
                  src={imgUrl}
                  alt={name}
                  imageUrlS={imageUrlS}
                  imageUrlM={imageUrlM}
                  imageUrlL={imageUrlL}
                  sizes={sizes}
                  hasWrapper
                />

                <div className="nft-preview__after" />
              </>
            )}
            <ResponsiveImage
              className={'nft-image'}
              src={imgUrl}
              alt={name}
              imageUrlS={imageUrlS}
              imageUrlM={imageUrlM}
              imageUrlL={imageUrlL}
              sizes={sizes}
              hasWrapper
            />
            {isOnAuction && isHighlight && bidEventStatus !== AUCTION_EVENT_STATUS.SELECTING && (
              <div className="gradient-wrapper">
                <CountDown
                  updateEventStatus={updateEventStatus}
                  type="common-card"
                  currentSellOrder={sellOrder}
                  className="highlight-countdown__sm"
                  showDay={false}
                />
              </div>
            )}
          </div>
          {renderCardInfo()}
        </div>
      )}
    </>
  );
};

export default memo(ProductContent);
