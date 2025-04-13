import { Col, Row, Avatar } from 'antd';
import { get } from 'lodash';
import { convertAddressToDisplayValue, formatCommaNumber, getLinkImgUrl } from 'utils';
import DefaultAvatarStoreOwner from 'public/svg/default_avatar.svg';
import EllipsisText from '@components//EllipsisText';
import NumberFormat from '@components//NumberFormat';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { FORMAT_DAY, FORMAT_TIME } from '@common//constant';

const BidOrOfferItem = ({ item, bid }: { item: any; bid?: boolean }) => {
  const userData = get(item, ['user', 0]) || {};
  const { t } = useTranslation('common');
  const createdAt = new Date(item.createdAt);
  return (
    <Row justify="space-between" align="middle" className="nft__list-owner__item w-100">
      <Row align="middle" className="no-wrap nft__list-owner__item--left">
        <Avatar size={40} src={getLinkImgUrl(userData.avatarUrl, DefaultAvatarStoreOwner)} />
        <Col className="nft__list-owner__item__info">
          {userData.username ? (
            <EllipsisText text={userData.username} className="nft__list-owner__item__name" />
          ) : (
            <p className="nft__list-owner__item__name">{convertAddressToDisplayValue(userData.networkAddress)}</p>
          )}

          <p className="nft__list-owner__item__content">
            {bid && <span>{t('bid.bidFor')}&nbsp;</span>}
            <NumberFormat
              thousandSeparator
              displayType="text"
              suffix={` ${item.currencyName}`}
              value={item.totalAmount}
              className="nft__list-owner__item__content--price"
            />
            {!bid && (
              <>
                &nbsp;
                <span>
                  {item.quantity === 1
                    ? t('nft_detail.forEdition', { numberOfEdition: item.quantity })
                    : t('nft_detail.forEditions', { numberOfEdition: formatCommaNumber(item.quantity) })}
                </span>
              </>
            )}
          </p>
        </Col>
      </Row>
      <Col className="no-wrap nft__list-owner__item__time">
        <p>{format(createdAt, FORMAT_DAY)}</p>
        <p>{format(createdAt, FORMAT_TIME)}</p>
      </Col>
    </Row>
  );
};

export default BidOrOfferItem;
