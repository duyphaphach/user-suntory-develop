import { Col, Row, Typography } from 'antd';
import Link from 'next/link';
import RenderOnSalePrice from '@components//pages/nft/RenderOnSalePrice';
import BoxCountDown, { BoxCountDownProps } from '../BoxDetailButton/BoxCountDown';
import BoxEdition from '../BoxEdition';
import ShareButton from '@components//ShareButton';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreUrl } from 'redux/preference/selector';
import { WEB_URL } from '@common//constant/url';
import BoxDetailButton from '../BoxDetailButton';
import { SELL_ORDER_STORE_STATUS } from '@common//constant';
import { BtnInvalid } from '../../nft/NftDetailButton/ActionsButton';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';

const { Paragraph } = Typography;

type MysteryBoxCardProps = { data?: any; callbackUpdateStatus?: any } & BoxCountDownProps;

const MysteryBoxCard = ({ data, callbackUpdateStatus, type }: MysteryBoxCardProps) => {
  const { imageUrl, name, availabilityOfSale, _id, sellOrderActive, price, currencyName, soldQuantity } = data || {};
  const { status } = sellOrderActive || {};
  const storeUrl = useAppSelector(selectStoreUrl);
  

  const updateEventStatus = (status: number) => {
    if (status === AUCTION_EVENT_STATUS.ENDED) {
      callbackUpdateStatus(_id);
    }
  };

  const url = `${WEB_URL.BOX_EVENT}/${_id}`;

  const isActiveSO = status === SELL_ORDER_STORE_STATUS.ACTIVE || status === SELL_ORDER_STORE_STATUS.CANCEL_PROCESSING;
  const isBlockedSO = status === SELL_ORDER_STORE_STATUS.BLOCKED;

  return (
    <Link href={url}>
      <a>
        <div className="box-card">
          <Row className="box-card__wrapper" gutter={[32, 24]} wrap={false}>
            <Col>
              <img className="box-card__img" src={imageUrl} alt={name} />
            </Col>
            <Col flex={1}>
              <div>
                <Row justify="space-between" gutter={16} wrap={false}>
                  <Col>
                    <Paragraph className="title-24" ellipsis={{ rows: 1, tooltip: true }}>
                      {name}
                    </Paragraph>
                  </Col>
                  <Col>
                    <div className="wrapper center-flex-item social-group">
                      <ShareButton url={`${storeUrl}${url}`} />
                    </div>
                  </Col>
                </Row>
              </div>
              <BoxEdition className="box-card__edition" available={isActiveSO ? availabilityOfSale : soldQuantity} />
              {isActiveSO ? (
                <BoxCountDown
                  currentSellOrder={data}
                  type={type}
                  className="box-card__countdown"
                  updateEventStatus={updateEventStatus}
                />
              ) : isBlockedSO ? (
                <div className="box-detail__buy--btn">
                  <BtnInvalid tooltip={'resell.resellInvalid'} text="box.testYourLuck" />
                </div>
              ) : (
                <BoxDetailButton boxData={{ sellOrder: { ...sellOrderActive, price, currencyName } }} type="event" />
              )}
              <RenderOnSalePrice className="box-card__price mt-4" currentSellOrder={data} />
            </Col>
          </Row>
        </div>
      </a>
    </Link>
  );
};

export default MysteryBoxCard;
