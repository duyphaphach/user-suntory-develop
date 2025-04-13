import { TFunction } from 'next-i18next';
import { Button } from 'antd';
import { differenceInMilliseconds, format } from 'date-fns';

import { FORMAT_DAY, FORMAT_TIME, OFFER_STATUS, SELL_ORDER_STATUS } from '@common//constant';
import Status from '@components//Status';
import NumberFormat from '@components//NumberFormat';
import EllipsisText from '@components//EllipsisText';
import { displayTokenPrice } from 'utils';
import { OFFER_TYPE } from '@common//constant/auction';
import Link from 'next/link';
import { WEB_URL } from '@common//constant/url';

export const columns = (t: TFunction, getOffer: any, { sortField, sortOrder }: any) => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
    className: 'column-no',
    width: 40,
  },
  {
    title: t('common.item'),
    dataIndex: 'name',
    key: 'name',
    sorter: true,
    sortOrder: sortField === 'name' && sortOrder,
    render: (value: any) => renderNFT(value),
    width: 140,
    className: 'my-offer__price my-offer__name',
  },
  {
    title: t('common.type'),
    dataIndex: 'type',
    key: 'type',
    render: (value: any) => {
      if (value === OFFER_TYPE.BID) {
        return <div className="my-offer__type--bid">{t('common.bid')}</div>;
      }
      if (value === OFFER_TYPE.OFFER) {
        return <div className="my-offer__type--offer">{t('common.offer')}</div>;
      }
      return '';
    },
    width: 60,
    className: 'my-offer__type',
  },
  {
    title: t('nft_detail.unit_price'),
    dataIndex: 'price',
    key: 'price',
    render: (value: number, record: any) => (
      <EllipsisText className="my-offer__price" text={displayTokenPrice(value, record.currencyName)} />
    ),
    width: 85,
  },
  {
    title: t('nft_detail.quantity'),
    dataIndex: 'quantity',
    key: 'quantity',
    width: 80,
    render: (value: number) => <NumberFormat thousandSeparator value={value} displayType="text" />,
  },
  {
    title: t('common.amount'),
    dataIndex: 'totalAmount',
    key: 'totalAmount',
    render: (value: number, record: any) => (
      <EllipsisText className="my-offer__price" text={displayTokenPrice(value, record.currencyName)} />
    ),
    width: 120,
  },
  {
    title: t('bid.expiryDate'),
    dataIndex: 'expDate',
    key: 'expDate',
    render: (time: any) => renderDateTime(time),
    className: 'column-time',
    sorter: true,
    sortOrder: sortField === 'expDate' && sortOrder,
    width: 100,
  },
  {
    title: t('nft_detail.text_status'),
    dataIndex: 'status',
    key: 'status',
    align: 'center',
    render: (value: number, record: any) => renderStatus(value, record.expDate),
    className: 'column-status',
    width: 100,
  },
  {
    title: t('nft_detail.text_actions'),
    dataIndex: 'status',
    key: 'actions',
    render: (value: number, record: any) => renderAction(record, t, getOffer),
    align: 'center',
    width: 40,
  },
];

const renderStatus = (status: number, expDate: Date) => {
  if (status === 1) {
    if (differenceInMilliseconds(expDate, new Date()) < 0) {
      return <Status type="offer" status={2} isEllipsis={false} />;
    }
    return <Status type="offer" status={1} isEllipsis={false} />;
  }
  return <Status type="offer" status={status} isEllipsis={false} />;
};

const renderAction = (record: any, t: TFunction, getOffer: any) => {
  const { status, expDate, sellOrder } = record;

  const { status: sellOrderStatus } = sellOrder[0] || {};
  const isOfferOpen = status === 1 && differenceInMilliseconds(expDate, new Date()) > 0;
  const isSellOrderCanceling = sellOrderStatus == SELL_ORDER_STATUS.CANCEL_PROCESSING;
  if (!!isOfferOpen) {
    return (
      <Button disabled={!!isSellOrderCanceling} type="link" onClick={() => getOffer(record)}>
        {t('nft_detail.text_cancel')}
      </Button>
    );
  }

  return null;
};

const renderDateTime = (date: Date) => {
  return (
    <>
      <div>{format(date, FORMAT_DAY)}</div>
      <div>{format(date, FORMAT_TIME)}</div>
    </>
  );
};

const renderNFT = (value: { imageUrl: string; name: string; imageUrlS: string; urlCode: string }) => (
  <Link href={`${WEB_URL.NFT}/${value.urlCode}`}>
    <a>
      <div className="column-name__block">
        <img src={value.imageUrlS || value.imageUrl} alt={value.name} className="nft-image" />
        <EllipsisText text={value.name} />
      </div>
    </a>
  </Link>
);

export const filterOptions = (t: TFunction) => [
  {
    name: t('common.text_all'),
    value: OFFER_STATUS.ALL,
  },
  {
    name: t('common.text_open'),
    value: OFFER_STATUS.OPEN,
  },
  {
    name: t('common.text_accepted'),
    value: OFFER_STATUS.ACCEPTED,
  },
  {
    name: t('common.text_expired'),
    value: OFFER_STATUS.EXPIRED,
  },
  {
    name: t('common.text_cancelled'),
    value: OFFER_STATUS.CANCELLED,
  },
  {
    name: t('common.text_processing'),
    value: OFFER_STATUS.PROCESSING,
  },
];

export const filterTypeOfferOptions = (t: TFunction) => [
  {
    name: t('common.text_all'),
    value: null,
  },
  {
    name: t('common.bid'),
    value: OFFER_TYPE.BID,
  },
  {
    name: t('common.offer'),
    value: OFFER_TYPE.OFFER,
  },
];
