import { defaultButton } from '@common//constant/buttonConfig';
import { useAppSelector } from '@common//customHook/store';
import NfityButtonComponent from '@components//Base/Button';
import EllipsisText from '@components//EllipsisText';
import LoadingIcon from '@components//LoadingIcon';
import NumberFormat from '@components//NumberFormat';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import { Col, Image, Row, Spin, Typography } from 'antd';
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
};

const CancelOffer: FC<OfferProps> = ({ offer, onSubmit, isLoading }) => {
  const { t } = useTranslation('common');
  const store = useStore();

  const { imageUrl, name, price, quantity, totalAmount, currencyName = '', currencyKey = '' } = offer;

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
      <Title level={5}>{t('my_account.cancel_offer_modal_title')}</Title>

      <Row gutter={[16, 16]} align="middle" justify="space-between">
        <Col>
          <Paragraph className="sub-title">{t('nft_detail.make_offer_modal_item')}</Paragraph>
        </Col>
        <Col span={18}>
          <div className="cancel-offer__info">
            <EllipsisText className="ant-typography sub-text" text={name} />
            <Image src={imageUrl} alt={name} preview={false} />
          </div>
        </Col>
      </Row>

      <Row gutter={[16, 16]} align="top" justify="space-between">
        <Col>
          <Paragraph className="sub-title">{t('nft_detail.unit_price')}</Paragraph>
        </Col>
        <Col span={15}>
          <div className="cancel-offer__input-section">
            <Paragraph className="sub-text--16">
              <NumberFormat thousandSeparator displayType="text" suffix={` ${currencyName}`} value={price} />
            </Paragraph>
            <Paragraph className="sub-text--usd">
              <VirtualMoneyToUsd
                value={convertCoinToDollar(price, coinRate)}
                fixedDecimalScale
                rateVirtualMoney={coinRate}
              />
            </Paragraph>
          </div>
        </Col>
      </Row>

      <Row gutter={[16, 16]} align="top" justify="space-between">
        <Col>
          <Paragraph className="sub-title">{t('nft_detail.quantity')}</Paragraph>
        </Col>
        <Col span={15}>
          <div className="cancel-offer__input-section">
            <Paragraph className="sub-text--16">
              {quantity > 1
                ? t('nft_detail.text_quantity_copies', { quantity })
                : t('nft_detail.text_quantity_copy', { quantity })}
            </Paragraph>
          </div>
        </Col>
      </Row>

      <Row gutter={[16, 16]} align="top" justify="space-between">
        <Col>
          <Paragraph className="sub-title">{t('nft_detail.make_offer_modal_offer_amount')}</Paragraph>
        </Col>
        <Col span={15}>
          <div className="cancel-offer__input-section">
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
          </div>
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

export default CancelOffer;
