import { Col, Row, Typography } from 'antd';
import { useAppSelector } from '@common//customHook/store';
import NumberFormat from '@components//NumberFormat';
import MyTypography from '@components//Typography';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import { selectCoinRate } from 'redux/coin/selector';
import { convertCoinToDollar } from 'utils';
const { Title } = Typography;

const RenderOnSalePrice = ({
  currentSellOrder,
  price,
  className,
}: {
  currentSellOrder: any;
  price?: any;
  className?: any;
}) => {
  const { currencyKey, currencyName, price: sellOrderPrice, usdPrices, usdPrice } = currentSellOrder || {};
  const coinRate = useAppSelector(selectCoinRate(currencyKey));

  return (
    <Row gutter={8} className={className} align="middle">
      <Col>
        <Title level={4} className="price">
          <NumberFormat
            thousandSeparator
            displayType="text"
            suffix={` ${currencyName}`}
            value={price || sellOrderPrice}
          />
        </Title>
      </Col>
      <Col>
        <MyTypography type="subtitle1 total-price">
          <VirtualMoneyToUsd
            value={price ? convertCoinToDollar(price, coinRate) : usdPrices || usdPrice}
            fixedDecimalScale
            rateVirtualMoney={coinRate}
          />
        </MyTypography>
      </Col>
    </Row>
  );
};
export default RenderOnSalePrice;
