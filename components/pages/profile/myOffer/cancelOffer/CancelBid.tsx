import { defaultButton } from '@common//constant/buttonConfig';
import { useAppSelector } from '@common//customHook/store';
import NfityButtonComponent from '@components//Base/Button';
import EllipsisText from '@components//EllipsisText';
import NumberFormat from '@components//NumberFormat';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import { Col, Image, Row, Typography } from 'antd';
import { get } from 'lodash';
import { useTranslation } from 'next-i18next';
import { FC, Fragment } from 'react';
import { useStore } from 'react-redux';
import { selectCoinRate } from 'redux/coin/selector';
import { checkForCloseStore, convertCoinToDollar } from 'utils';

const { Title, Paragraph } = Typography;

type OfferProps = {
  offer?: any;
  onSubmit: any;
  isLoading: boolean;
  title?: string;
};

const CancelBid: FC<OfferProps> = ({ offer, onSubmit, isLoading, title = 'bid.cancelBid' }) => {
  const { t } = useTranslation('common');
  const store = useStore();

  const { imageUrl, name, totalAmount, currencyName = '', currencyKey = '' } = offer;

  let coinRate = get(offer, ['sellOrder', 0, 'exchangeRate']);
  const currentCoinRate = useAppSelector(selectCoinRate(currencyKey));
  if (!coinRate) {
    coinRate = currentCoinRate;
  }

  const handleSubmit = async () => {
    if (!onSubmit) {
      return;
    }

    const isStoreClose = await checkForCloseStore(store);
    if (!isStoreClose) {
      onSubmit();
    }
  };

  return (
    <Fragment>
      <Title level={5}>{t(title)}</Title>
      <Row gutter={[16, 16]} justify="space-between" align="middle">
        <Col>
          <Paragraph className="sub-title">{t('nft_detail.make_offer_modal_item')}</Paragraph>
        </Col>
        <Col span={18} className="cancel-bid__item-content">
          <EllipsisText className="ant-typography sub-text" text={name} />
          <Image src={imageUrl} alt={name} preview={false} />
        </Col>
      </Row>
      <Row gutter={[16, 16]} justify="space-between" align="top" className="cancel-bid__price">
        <Col span={8}>
          <Paragraph className="sub-title">{t('bid.bidAmount')}</Paragraph>
        </Col>
        <Col span={16} className="cancel-bid__price__detail">
          <Paragraph className="sub-text--16">
            <NumberFormat thousandSeparator displayType="text" suffix={` ${currencyName}`} value={totalAmount} />
          </Paragraph>
          <Paragraph className="sub-text--usd">
            <VirtualMoneyToUsd
              value={convertCoinToDollar(totalAmount, coinRate)}
              fixedDecimalScale
              rateVirtualMoney={coinRate}
            />
          </Paragraph>
        </Col>
      </Row>
      <NfityButtonComponent
        data={{
          ...defaultButton,
          fontSize: 16,
        }}
        handleOnClick={handleSubmit}
        loading={isLoading}
      >
        {t('common.text_confirm')}
      </NfityButtonComponent>
    </Fragment>
  );
};

export default CancelBid;
