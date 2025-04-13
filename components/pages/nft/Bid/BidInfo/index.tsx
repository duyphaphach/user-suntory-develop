import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import CountDown from './CountDown';
import RenderOnSalePrice from '../../RenderOnSalePrice';

type BidInfoType = {
  currentSellOrder: any;
  fetchData: any;
  updateEventStatus: any;
};

const BidInfo: FC<BidInfoType> = ({ currentSellOrder, updateEventStatus }) => {
  const { t } = useTranslation('common');
  const { highestBid: highestBidSO, price } = currentSellOrder || {};
  const hasBid = highestBidSO && highestBidSO !== '0';
  return (
    <div className="bid-info">
      <CountDown currentSellOrder={currentSellOrder} updateEventStatus={updateEventStatus} />
      <div className="bid-info__des">
        🔥 <span>{t(hasBid ? 'bid.highestBid' : 'bid.minimunBid')}</span>
      </div>
      <RenderOnSalePrice currentSellOrder={currentSellOrder} price={hasBid ? highestBidSO : price} />
    </div>
  );
};

export default BidInfo;
