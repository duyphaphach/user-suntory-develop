import { TFunction } from 'next-i18next';
import { Button, Space } from 'antd';
import NumberFormat from '@components//NumberFormat';
import { viewTransactionDetail } from 'utils';
import { renderDateTime, renderMoney, renderNftNameWithImg } from '@components//Table/ForRenderTable';
import OpenNewTab from 'public/svg/open_new_tab';
import ShippingIcon from 'public/svg/shippingIcon';
import { isEmpty } from 'lodash';
import { getPaymentTypeText, PAYMENT_TYPE } from '@common//constant/fiat';
import { SELLING_METHOD_TYPE } from '@common//constant';
import EyeIcon from 'public/svg/eye';

export const getColumns = (
  t: TFunction,
  { sortField, sortOrder }: any,
  explorerUrl: any,
  openShippingDetail: (id: string) => void,
  store: any,
  isCardanoChain?: boolean,
) =>
  [
    {
      title: t('common.no'),
      dataIndex: 'no',
      key: 'no',
      className: 'column-no',
      width: 40,
    },
    {
      title: t('nft_detail.text_purchase_time'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time: any) => renderDateTime(time),
      className: 'column-time',
      sorter: true,
      sortOrder: sortField === 'createdAt' && sortOrder,
      width: 120,
    },
    {
      title: t('common.item'),
      dataIndex: 'nftName',
      key: 'nftName',
      sorter: true,
      sortOrder: sortField === 'nftName' && sortOrder,
      render: (value: any, record: any) => renderNftNameWithImg(record, store),
      width: 150,
      className: 'column-name',
    },
    {
      ...(!isCardanoChain
        ? {
            title: t('nft_detail.nft_type'),
            dataIndex: 'type',
            key: 'type',
            width: 120,
            render: (value: number) => renderType(value, t),
          }
        : null),
    },
    {
      title: t('nft_detail.unit_price'),
      dataIndex: 'price',
      key: 'price',
      width: 80,
      sorter: !!isCardanoChain,
      sortOrder: sortField === 'price' && sortOrder,
      ellipsis: true,
      render: (value: number, { currencyName = '' }: any) => renderMoney(value, currencyName),
    },
    {
      title: t('nft_detail.quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: true,
      sortOrder: sortField === 'quantity' && sortOrder,
      width: 70,
      render: (value: number) => <NumberFormat thousandSeparator value={value} displayType="text" />,
    },
    {
      title: t('common.paidAmount'),
      dataIndex: 'paidAmount',
      key: 'paidAmount',
      sorter: !!isCardanoChain,
      sortOrder: sortField === 'paidAmount' && sortOrder,
      width: 70,
      render: (value: number, { currencyName = '', paidAmountFiat, paymentType }: any) =>
        renderMoney(value, currencyName, paymentType, paidAmountFiat),
    },
    {
      ...(!isCardanoChain
        ? {
            title: t('fiat.paymentType'),
            dataIndex: 'paymentType',
            key: 'paymentType',
            width: '15%',
            render: function renderPaymentType(type: any) {
              return <span>{getPaymentTypeText(t)[type]}</span>;
            },
          }
        : null),
    },
    {
      title: t('nft_detail.text_actions'),
      dataIndex: 'detail',
      key: 'detail',
      render: ({ txId, shippingInfo }: any) => (
        <div className="column-action">
          <Space size={16}>
            {!isEmpty(shippingInfo) && !shippingInfo?.isSkip && (
              <Button className="btn-link" type="link" onClick={() => openShippingDetail(shippingInfo)}>
                <ShippingIcon />
              </Button>
            )}
            <Button className="btn-link" type="link" target="_blank" href={viewTransactionDetail(txId, explorerUrl)}>
              <OpenNewTab />
            </Button>
          </Space>
        </div>
      ),
      align: 'center',
      width: 70,
    },
  ].filter((item) => !isEmpty(item));

const renderType = (type: number, t: TFunction) => {
  switch (type) {
    case SELLING_METHOD_TYPE.BUY_NOW:
      return <div className="type__instant-sale">{t('nft_detail.text_instant_sale')}</div>;
    case SELLING_METHOD_TYPE.MAKE_OFFER:
      return <div className="type__offering">{t('nft_detail.text_offering')}</div>;
    case SELLING_METHOD_TYPE.TIMED_AUCTION:
      return <div className="color_red">{t('bid.timedAuction')}</div>;
    case SELLING_METHOD_TYPE.MYSTERY_BOX:
      return <div className="type__box">{t('box.title')}</div>;
    default:
      break;
  }
};

export const filterOptions = (t: TFunction) => [
  {
    name: t('common.text_all'),
    value: 0,
  },
  {
    name: t('nft_detail.text_instant_sale'),
    value: SELLING_METHOD_TYPE.BUY_NOW,
  },
  // {
  //   name: t('nft_detail.text_offering'),
  //   value: SELLING_METHOD_TYPE.MAKE_OFFER,
  // },
  // {
  //   name: t('bid.timedAuction'),
  //   value: SELLING_METHOD_TYPE.TIMED_AUCTION,
  // },
  // {
  //   name: t('box.title'),
  //   value: SELLING_METHOD_TYPE.MYSTERY_BOX,
  // },
];

export const filterPayment = (t: TFunction) => [
  {
    name: t('common.text_all'),
    value: 0,
  },
  {
    name: getPaymentTypeText(t)[PAYMENT_TYPE.CRYPTO],
    value: PAYMENT_TYPE.CRYPTO,
  },
  {
    name: getPaymentTypeText(t)[PAYMENT_TYPE.FIAT],
    value: PAYMENT_TYPE.FIAT,
  },
];

export const saleHistoryColumns = (
  t: TFunction,
  { sortField, sortOrder }: any,
  explorerUrl: any,
  store,
  isCardanoChain?: boolean,
) =>
  [
    {
      title: t('common.no'),
      dataIndex: 'no',
      key: 'no',
      className: 'column-no',
      width: 30,
    },
    {
      title: t('history.saleDate'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time: any) => renderDateTime(time),
      className: 'column-time',
      sorter: true,
      sortOrder: sortField === 'createdAt' && sortOrder,
      width: 100,
    },
    {
      title: t('common.item'),
      dataIndex: 'nftName',
      key: 'nftName',
      sorter: true,
      sortOrder: sortField === 'nftName' && sortOrder,
      render: (value: any, record: any) => renderNftNameWithImg(record, store),
      width: 150,
      className: 'column-name',
    },
    {
      title: t('nft_detail.unit_price'),
      dataIndex: 'price',
      key: 'price',
      width: 70,
      ellipsis: true,
      sorter: !!isCardanoChain,
      sortOrder: sortField === 'price' && sortOrder,
      render: (value: number, { currencyName = '' }: any) => renderMoney(value, currencyName),
    },
    {
      title: t('history.quantity'),
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: true,
      sortOrder: sortField === 'quantity' && sortOrder,
      width: 70,
      render: (value: number) => <NumberFormat thousandSeparator value={value} displayType="text" />,
    },
    {
      title: t('history.royalties'),
      dataIndex: 'royalty',
      key: 'royalty',
      sorter: !!isCardanoChain,
      sortOrder: sortField === 'royalty' && sortOrder,
      width: 70,
      render: (value: number, { currencyName = '' }: any) => renderMoney(value, currencyName),
    },
    {
      title: t('history.serviceFee'),
      dataIndex: 'serviceFee',
      key: 'serviceFee',
      sorter: !!isCardanoChain,
      sortOrder: sortField === 'serviceFee' && sortOrder,
      width: 80,
      render: (value: number, { currencyName = '' }: any) => renderMoney(value, currencyName),
    },
    {
      title: t('history.totalEarnings'),
      dataIndex: 'totalEarning',
      key: 'totalEarning',
      sorter: !!isCardanoChain,
      sortOrder: sortField === 'totalEarning' && sortOrder,
      width: 100,
      render: (value: number, { currencyName = '' }: any) => renderMoney(value, currencyName),
    },
    !isCardanoChain
      ? {
          title: t('fiat.paymentType'),
          dataIndex: 'paymentType',
          key: 'paymentType',
          width: '15%',
          render: function renderPaymentType(type: any) {
            return <span>{getPaymentTypeText(t)[type]}</span>;
          },
        }
      : {},
    {
      title: t('nft_detail.text_actions'),
      dataIndex: 'detail',
      key: 'detail',
      render: (value: string) => (
        <Button type="link" target="_blank" href={viewTransactionDetail(value, explorerUrl)}>
          {t('common.text_view_detail')}
        </Button>
      ),
      align: 'center',
      width: 70,
    },
  ].filter((item) => !isEmpty(item));

export const airdropHistoryColumns = (
  t: TFunction,
  { sortField, sortOrder }: any,
  explorerUrl: any,
  openShippingDetail: (id: string) => void,
) => [
  {
    title: t('common.no'),
    dataIndex: 'no',
    key: 'no',
    className: 'column-no',
    width: 30,
  },
  {
    title: t('airdrop.claimedDate'),
    dataIndex: 'claimedDate',
    key: 'claimedDate',
    sorter: true,
    sortOrder: sortField === 'claimedDate' && sortOrder,
    render: (time: any) => renderDateTime(time),
    width: 100,
  },
  {
    title: t('common.item'),
    dataIndex: 'nft',
    key: 'nft',
    render: (value: any) => renderNftNameWithImg(value, ''),
    width: 150,
  },
  {
    title: t('airdrop.airdropEvent'),
    dataIndex: 'airdrop',
    key: 'airdrop',
    width: 70,
    render: (value: any) => renderNftNameWithImg(value, '', true),
  },
  {
    title: t('history.quantity'),
    dataIndex: 'quantity',
    key: 'quantity',
    sorter: true,
    sortOrder: sortField === 'quantity' && sortOrder,
    render: (value: number) => <NumberFormat thousandSeparator value={value} displayType="text" />,
    width: 70,
  },
  {
    title: t('nft_detail.text_actions'),
    dataIndex: 'detail',
    key: 'detail',
    render: ({ shippingInfo, txId }: any) => (
      <div className="column-action">
        <Space size={16}>
          {!isEmpty(shippingInfo) && !shippingInfo?.isSkip && (
            <Button className="btn-link shipping-btn" type="link" onClick={() => openShippingDetail(shippingInfo)}>
              <ShippingIcon />
            </Button>
          )}
          <Button className="btn-link" type="link" target="_blank" href={viewTransactionDetail(txId, explorerUrl)}>
            <OpenNewTab />
          </Button>
        </Space>
      </div>
    ),
    align: 'center',
    width: 70,
  },
];

export const burnRedeemHistoryColumns = (
  t: TFunction,
  { sortField, sortOrder }: any,
  explorerUrl: any,
  openRedeemDetail: (id: string) => void,
) => [
  {
    title: t('common.no'),
    dataIndex: 'no',
    key: 'no',
    className: 'column-no',
    width: 30,
  },
  {
    title: t('redeem.redeemedDate'),
    dataIndex: 'redeemDate',
    key: 'redeemDate',
    sorter: true,
    sortOrder: sortField === 'redeemDate' && sortOrder,
    render: (time: any) => renderDateTime(time),
    width: 100,
  },
  {
    title: t('redeem.redeemedItem'),
    dataIndex: 'nft',
    key: 'nft',
    render: (value: any) => renderNftNameWithImg(value, ''),
    width: 150,
  },
  {
    title: t('redeem.burnRedeemEvent'),
    dataIndex: 'event',
    key: 'event',
    width: 70,
    render: (value: any) => renderNftNameWithImg(value, '', false, true),
  },
  {
    title: t('redeem.redeemedQuantity'),
    dataIndex: 'quantity',
    key: 'quantity',
    align: 'center',
    sorter: true,
    sortOrder: sortField === 'quantity' && sortOrder,
    render: (value: number) => <NumberFormat thousandSeparator value={value} displayType="text" />,
    width: 70,
  },
  {
    title: t('nft_detail.text_actions'),
    dataIndex: 'detail',
    key: 'detail',
    render: ({ txId, id }: any) => (
      <Space size={8}>
        <Button className="btn-link view-btn" type="link" onClick={() => openRedeemDetail(id)}>
          <EyeIcon />
        </Button>
        <Button className="btn-link" type="link" target="_blank" href={viewTransactionDetail(txId, explorerUrl)}>
          <OpenNewTab />
        </Button>
      </Space>
    ),
    align: 'center',
    width: 70,
  },
];
