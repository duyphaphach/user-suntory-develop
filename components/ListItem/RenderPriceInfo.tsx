import { DECIMAL_SCALE_NUMBER, NFT_STATUS, RESELL_ORDER_STATUS, SELL_STATUS } from '@common//constant';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import NumberFormat from '../NumberFormat';
import VirtualMoneyToUsd from '../VirtualMoneyToUsd';
import cx from 'classnames';
import { convertVirtualMoneyToDollar } from 'utils/bigNumber';
import isEmpty from 'lodash/isEmpty';

const { Text } = Typography;

const RenderPriceInfo = ({
  item,
  price,
  isGameCard,
  hasHighestBid,
}: {
  item: any;
  price?: any;
  isGameCard?: boolean;
  hasHighestBid?: boolean;
}) => {
  const { t } = useTranslation();

  const { sellStatus, onBurnRedeem, onAirdrop, status, resellStatus, sellOrderResell, sellOrder } = item || {};

  if (sellStatus === SELL_STATUS.SOLD_OUT) {
    return <Text className="list__comming-soon">{t('common.soldOut')}</Text>;
  }

  if (onBurnRedeem && isEmpty(sellOrderResell)) {
    return <Text className="list__comming-soon list__comming-soon--on-airdrop">{t('redeem.onBurnRedeem')}</Text>;
  }

  if (onAirdrop && isEmpty(sellOrderResell)) {
    return <Text className="list__comming-soon list__comming-soon--on-airdrop">{t('airdrop.onAirdrop')}</Text>;
  }

  if (sellStatus === SELL_STATUS.NOT_FOR_SALE) {
    return <Text className="list__comming-soon">{t('common.coming_soon')}</Text>;
  }

  if (!onAirdrop && !onBurnRedeem && [NFT_STATUS.ON_SALE, NFT_STATUS.PROCESSING].includes(status)) {
    // for case store owner put on sale => get data from sell order
    const { price: priceSO, currencyName, exchangeRate, highestBid } = sellOrder || {};
    const priceVal = hasHighestBid ? highestBid : price === 'price' ? priceSO : item?.[price];

    return (
      <Text className={cx('list__price', { 'list__price--game-nft': isGameCard })}>
        <NumberFormat
          thousandSeparator
          displayType="text"
          value={priceVal}
          suffix={` ${price === 'totalRevenue' ? '$' : currencyName || ''}`}
          fixedDecimalScale
          {...(price === 'totalRevenue' && { decimalScale: DECIMAL_SCALE_NUMBER })}
        />
        <VirtualMoneyToUsd
          className={price !== 'totalRevenue' ? 'list__price-convert' : ''}
          value={convertVirtualMoneyToDollar(priceVal, exchangeRate)}
          fixedDecimalScale
          rateVirtualMoney={exchangeRate}
        />
      </Text>
    );
  }

  if (resellStatus === RESELL_ORDER_STATUS.ACTIVE) {
    // for case store owner is not put on sale and have resell => get data from sell order resell
    const { price: priceSO, exchangeRate, currencyName } = sellOrderResell || {};
    const value = price === 'price' ? priceSO : item?.[price];

    return (
      <Text className={cx('list__price', { 'list__price--game-nft': isGameCard })}>
        <NumberFormat
          thousandSeparator
          displayType="text"
          value={value}
          suffix={` ${price === 'totalRevenue' ? '$' : currencyName || ''}`}
          fixedDecimalScale
          {...(price === 'totalRevenue' && { decimalScale: DECIMAL_SCALE_NUMBER })}
        />
        <VirtualMoneyToUsd
          className={price !== 'totalRevenue' ? 'list__price-convert' : ''}
          value={convertVirtualMoneyToDollar(value, exchangeRate)}
          fixedDecimalScale
          rateVirtualMoney={exchangeRate}
        />
      </Text>
    );
  }

  return <Text className="list__comming-soon">{t('common.coming_soon')}</Text>;
};
export default RenderPriceInfo;
