import Paragraph from 'antd/lib/typography/Paragraph';
import Text from 'antd/lib/typography/Text';
import Title from 'antd/lib/typography/Title';
import { useTranslation } from 'react-i18next';
import { getHasHighestBid } from 'utils';
import { convertVirtualMoneyToDollar } from 'utils/bigNumber';
import EllipsisText from '../EllipsisText';
import NumberFormat from '../NumberFormat';
import CountDown from '../pages/nft/Bid/BidInfo/CountDown';
import VirtualMoneyToUsd from '../VirtualMoneyToUsd';

const NftCardBidInfo = ({
  item,
  isHighlight,
  updateEventStatus,
}: {
  item: any;
  isHighlight?: boolean;
  updateEventStatus?: any;
}) => {
  const { t } = useTranslation('common');
  const { name, sellOrder } = item || {};
  const { price, currencyName, exchangeRate, highestBid } = sellOrder || {};
  const hasHighestBid = getHasHighestBid(sellOrder);
  const renderPrice = hasHighestBid ? highestBid : price;

  return (
    <div className="nft-card__countdown">
      {!isHighlight && (
        <CountDown
          type="common-card"
          currentSellOrder={sellOrder}
          updateEventStatus={updateEventStatus}
          showDay={false}
        />
      )}
      <Title ellipsis className="list__title">
        <EllipsisText text={name} />
      </Title>
      <Paragraph className="list__edition">{t(hasHighestBid ? 'bid.highestBid' : 'bid.minimunBid')} 1/1</Paragraph>
      <Text className="list__price">
        <NumberFormat
          thousandSeparator
          displayType="text"
          value={renderPrice}
          suffix={` ${currencyName || ''}`}
          fixedDecimalScale
        />
        <VirtualMoneyToUsd
          className="list__price-convert"
          value={convertVirtualMoneyToDollar(renderPrice, exchangeRate)}
          rateVirtualMoney={exchangeRate}
        />
      </Text>
    </div>
  );
};
export default NftCardBidInfo;
