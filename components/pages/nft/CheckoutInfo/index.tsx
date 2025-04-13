import { Col, Image, Row, Typography } from 'antd';

import EllipsisText from '@components//EllipsisText';
import SelectPayment from '../BuyNow/SelectPayment';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@common//customHook/store';
import { CURRENCY, CURRENCY_KEY, CURRENT_WALLET } from '@common//constant';
import { selectListOwnerNft } from 'redux/nft/selector';

const { Title, Paragraph } = Typography;

interface CheckoutInfoProps {
  enableFiatPayment?: boolean;
  payment?: any;
  onChangePayment?: any;
  imageUrl: any;
  name: any;
  title: any;
  nft?: any;
}

const CheckoutInfo = ({
  enableFiatPayment,
  payment,
  onChangePayment,
  imageUrl,
  name,
  title,
  nft,
}: CheckoutInfoProps) => {
  const { t } = useTranslation('common');
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  return (
    <>
      <Title level={5}>{title}</Title>
      {currentWallet !== CURRENT_WALLET.WEB2 &&
        enableFiatPayment &&
        nft?.sellOrder?.currencyKey !== CURRENCY_KEY.TETHER_COIN && (
          <SelectPayment payment={payment} onChange={onChangePayment} />
        )}
      {/* <Row gutter={[16, 16]} align="middle" justify="space-between">
        <Col>
          <Paragraph>{t('nft_detail.make_offer_modal_item')}</Paragraph>
        </Col>
        <Col span={18}>
          <div className="checkout__info">
            <EllipsisText className="ant-typography" text={name} />
            <Image src={imageUrl} alt={name} preview={false} />
          </div>
        </Col>
      </Row> */}
    </>
  );
};

export default CheckoutInfo;
