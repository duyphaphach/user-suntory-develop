import { NFT_FORMAT, SELL_STATUS } from '@common//constant';
import { AUCTION_EVENT_STATUS, SELL_ORDER_TYPE } from '@common//constant/auction';
import { WEB_URL } from '@common//constant/url';
import { useBidEvent } from '@common//customHook';
import ViewPlay from '@components//Base/ViewPlay';
import EllipsisText from '@components//EllipsisText';
import RenderEditionText from '@components//ListItem/RenderEditionText';
import RenderPriceInfo from '@components//ListItem/RenderPriceInfo';
import CountDown from '@components//pages/nft/Bid/BidInfo/CountDown';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';
import { getHasHighestBid } from 'utils';

const HighlightGameItem = ({ item, previewMode }: { item: any; previewMode?: any }) => {
  const { t } = useTranslation('common');
  const { fileType, urlCode, imageUrl, name, imageUrlL, sellOrder, sellStatus } = item || {};
  const { type } = sellOrder || {};
  const router = useRouter();
  const { locale } = router;
  const { bidEventStatus, setBidEventStatus } = useBidEvent(sellOrder);
  const isOnAuction =
    sellStatus === SELL_STATUS.ON_SALE &&
    type === SELL_ORDER_TYPE.TIME_AUCTION &&
    bidEventStatus !== AUCTION_EVENT_STATUS.ENDED;
  const updateEventStatus = (status: any) => {
    setBidEventStatus(status);
  };
  const hasHighestBid = getHasHighestBid(sellOrder);
  const img = imageUrlL || imageUrl;

  const renderCardContent = () => {
    return (
      <div className="highlight-game-card">
        {fileType && [NFT_FORMAT.VIDEO, NFT_FORMAT.AUDIO].includes(fileType) && <ViewPlay />}
        <img src={img} className="highlight-game-card__img" />
        <div className="highlight-game-card__info">
          <EllipsisText text={name} className="highlight-game-card__name" />
          <RenderPriceInfo item={item} hasHighestBid={hasHighestBid} price="price" />
          <div className="highlight-game-card__edition">
            {isOnAuction ? (
              <>{t(hasHighestBid ? 'bid.highestBid' : 'bid.minimunBid')} 1/1</>
            ) : (
              <RenderEditionText item={item} />
            )}
          </div>
          {isOnAuction && (
            <CountDown
              className="nft-game-card__countdown"
              currentSellOrder={sellOrder}
              updateEventStatus={updateEventStatus}
              type="game-card"
              showDay={false}
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {previewMode && !urlCode ? (
        renderCardContent()
      ) : (
        <Link href={`${WEB_URL.NFT}/${urlCode}`} locale={locale}>
          <a>{renderCardContent()}</a>
        </Link>
      )}
    </>
  );
};
export default HighlightGameItem;
