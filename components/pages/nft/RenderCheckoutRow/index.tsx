import { Row, Col, Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import NumberFormat from '@components//NumberFormat';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import { convertCoinToDollar } from 'utils';

const { Paragraph } = Typography;
const RenderCheckoutRow = ({
  crytoVal,
  fiatVal,
  currencyName,
  rate,
  fiatPayment,
  title,
  customColTitle,
}: {
  crytoVal?: any;
  fiatVal?: any;
  currencyName?: any;
  rate?: any;
  fiatPayment?: boolean;
  title?: any;
  customColTitle?: any;
}) => {
  const { t } = useTranslation('common');
  return (
    <Row gutter={[16, 16]} align="top" justify="space-between">
      <Col>{customColTitle ? customColTitle : <Paragraph>{t(title)}</Paragraph>}</Col>
      <Col>
        <div className="buy-now__input-section total-amount">
          {fiatPayment ? (
            // <NumberFormat
            //   thousandSeparator
            //   displayType="text"
            //   value={convertCoinToDollar(fiatVal, rate)}
            //   decimalScale={2}
            //   prefix="$"
            // />

            <VirtualMoneyToUsd
              className="ant-typography body2 price-n1"
              fixedDecimalScale
              value={fiatVal}
              rateVirtualMoney={rate}
            />
          ) : (
            <>
              <NumberFormat
                thousandSeparator
                displayType="text"
                value={crytoVal}
                suffix={` ${currencyName}`}
                className="ant-typography body2 price-n1"
              />
              <VirtualMoneyToUsd
                className="ant-typography caption price-usd"
                fixedDecimalScale
                value={convertCoinToDollar(crytoVal, rate)}
                rateVirtualMoney={rate}
              />
            </>
          )}
        </div>
      </Col>
    </Row>
  );
};
export default RenderCheckoutRow;
