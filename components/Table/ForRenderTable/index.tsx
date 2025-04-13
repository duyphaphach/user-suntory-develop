import { format } from 'date-fns';
import Link from 'next/link';
import { Button, Col, Row } from 'antd';
import { TFunction } from 'next-i18next';

import { ACTIVITY_TYPE, FORMAT_DAY, FORMAT_TIME, SELLING_METHOD_TYPE } from '@common//constant';
import ExploreIcon from 'public/svg/explore_activity';
import IconCart from 'public/svg/sale_activity';
import IconBid from 'public/svg/sale_bid';
import IconOffer from 'public/svg/offer_activity';
import AirdropIconActivity from 'public/svg/airdrop-icon-activity';
import { convertAddressToDisplayValue, formatCommaNumber } from 'utils';
import EllipsisText from '@components//EllipsisText';
import { PAYMENT_TYPE } from '@common//constant/fiat';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import IconFire from 'public/svg/burn_redeem_activity';

export const renderDateTime = (date: Date) => {
  return (
    <>
      <div>{format(new Date(date), FORMAT_DAY)}</div>
      <div>{format(new Date(date), FORMAT_TIME)}</div>
    </>
  );
};

export const renderNameOrAddress = (name: any, add: any) => {
  return <div>{name || convertAddressToDisplayValue(add)}</div>;
};

export const renderFromColumn = (record: any, storeName: any) => {
  const { resellNetworkAddress, fromAddress, artistNickName, nftOrderResellId, usernameResell } = record;
  const displayName = artistNickName || storeName;
  return (
    <>
      {!nftOrderResellId ? (
        <EllipsisText text={displayName} />
      ) : (
        <>
          {usernameResell ? (
            <EllipsisText text={usernameResell} />
          ) : (
            <div>{convertAddressToDisplayValue(resellNetworkAddress || fromAddress)}</div>
          )}
        </>
      )}
    </>
  );
};

export const renderDateOptional = (record: any) => {
  const { buyDate, offerId, txId } = record;
  return (
    <Row gutter={12} align="middle" wrap={false} className="activity-history__sale-date">
      <Col>{renderDateTime(buyDate)}</Col>
      {!offerId && (
        <Col>
          <Button type="link" target="_blank" href={txId}>
            <ExploreIcon />
          </Button>
        </Col>
      )}
    </Row>
  );
};

export const renderNftNameWithImg = (
  { imageUrl, nftName, imageUrlS, urlCode, type, sellOrderId }: any,
  store: any,
  isAirdrop?: any,
  isRedeem?: boolean,
) => {
  const isMysteryBox = type === SELLING_METHOD_TYPE.MYSTERY_BOX;
  const endPath = isMysteryBox ? sellOrderId : urlCode;
  const path =
    isAirdrop || type === SELLING_METHOD_TYPE.AIRDROP
      ? WEB_URL.AIRDROP
      : isRedeem
      ? WEB_URL.BURN_REDEEM
      : isMysteryBox
      ? WEB_URL.BOX_EVENT
      : handleDynamicUrl(store?.domain, `${WEB_URL.NFT}`);

  const renderContent = () => (
    <div className="column-name__block">
      <img src={imageUrlS || imageUrl} alt={nftName} className="nft-image" />
      <EllipsisText className="nft-name" text={nftName} />
    </div>
  );
  if (endPath) {
    return (
      <a href={`${path}/${endPath}`} target="_blank" rel="noreferrer">
        {renderContent()}
      </a>
    );
  }
  return renderContent();
};

export const renderNftNameInActivityPage = (
  { imageUrl, nftName, imageUrlS, urlCode, boxId, boxUrlCode, sellOrderId, airdropUrlCode, type }: any,
  storeInfo,
) => {
  let url;
  let itemUrlCode;
  switch (type) {
    case ACTIVITY_TYPE.BOX:
      url = WEB_URL.BOX_EVENT;
      itemUrlCode = sellOrderId;
      break;
    case ACTIVITY_TYPE.AIRDROP:
      url = WEB_URL.AIRDROP;
      itemUrlCode = airdropUrlCode;
      break;
    case ACTIVITY_TYPE.BURN_REDEEM:
      url = WEB_URL.BURN_REDEEM;
      itemUrlCode = airdropUrlCode;
      break;
    default:
      url = WEB_URL.NFT;
      itemUrlCode = urlCode;
      break;
  }

  return (
    <Link href={handleDynamicUrl(storeInfo?.domain, `${url}/${itemUrlCode}`)}>
      <a>
        <div className="column-name__block">
          <img src={imageUrlS || imageUrl} alt={nftName} className="nft-image" />
          <EllipsisText className="nft-name" text={nftName} />
        </div>
      </a>
    </Link>
  );
};

export const renderActivityEvent = (t: TFunction, record: any) => {
  const { type } = record || {};
  let icon = <IconCart />;
  let text = 'common.sale';
  let className = 'sale';

  switch (type) {
    case ACTIVITY_TYPE.OFFER: {
      icon = <IconOffer />;
      text = 'common.offer';
      className = 'offer';
      break;
    }
    case ACTIVITY_TYPE.BID: {
      icon = <IconBid />;
      text = 'common.bid';
      className = 'bid';
      break;
    }
    case ACTIVITY_TYPE.AIRDROP: {
      icon = <AirdropIconActivity />;
      text = 'airdrop.airdrop';
      className = 'airdrop';
      break;
    }
    case ACTIVITY_TYPE.BURN_REDEEM: {
      icon = <IconFire />;
      text = 'redeem.burnRedeem';
      className = 'burn-redeem';
      break;
    }
    case ACTIVITY_TYPE.SALE:
    default: {
      break;
    }
  }

  return (
    <Row className="activity-history__event" align="middle" gutter={10}>
      <Col>{icon}</Col>
      <Col>
        <span className={className}>{t(text)}</span>
      </Col>
    </Row>
  );
};

export const renderMoney = (value: any, currencyName: any, paymentType?: any, paidAmountFiat?: any) => {
  return <>{`${formatCommaNumber(value)} ${currencyName}`}</>;
};
