import {
  renderActivityEvent,
  renderDateOptional,
  renderFromColumn,
  renderMoney,
  renderNameOrAddress,
  renderNftNameInActivityPage,
} from '@components//Table/ForRenderTable';
import { TFunction } from 'next-i18next';
import NumberFormat from 'components/NumberFormat';
import { ACTIVITY_TYPE } from '@common//constant';

export const activityColumns = (t: TFunction, { sortField, sortOrder }: any, storeName: any, storeInfo: any) => [
  {
    title: t('common.event'),
    dataIndex: 'orderId',
    key: 'orderId',
    width: '9%',
    ellipsis: true,
    render: (value: any, record: any) => renderActivityEvent(t, record),
  },
  {
    title: t('common.item'),
    dataIndex: 'item',
    key: 'item',
    render: (value: any, record: any) => renderNftNameInActivityPage(record, storeInfo),
    width: '20%',
    className: 'column-name',
    ellipsis: true,
  },
  {
    title: t('nft_detail.quantity'),
    dataIndex: 'quantity',
    key: 'quantity',
    width: '10%',
    ellipsis: true,
    render: (value: number) => <NumberFormat thousandSeparator value={value} displayType="text" />,
  },
  {
    title: t('common.amount'),
    dataIndex: 'paidAmount',
    key: 'paidAmount',
    width: '10%',
    ellipsis: true,
    render: (value: number, { currencyName = '', type }: any) => {
      if (type === ACTIVITY_TYPE.AIRDROP || type === ACTIVITY_TYPE.BURN_REDEEM) {
        return '--';
      }
      return renderMoney(value, currencyName);
    },
  },
  {
    title: t('common.from'),
    dataIndex: 'artistNickName',
    key: 'artistNickName',
    width: '15%',
    ellipsis: true,
    render: (text: any, record: any) => {
      const { offerId, userBuyName, networkAddress } = record;
      if (offerId) {
        // case make offer
        return renderNameOrAddress(userBuyName, networkAddress);
      }
      return renderFromColumn(record, storeName);
    },
  },
  {
    title: t('common.to'),
    dataIndex: 'userBuyName',
    key: 'userBuyName',
    width: '15%',
    ellipsis: true,
    render: (text: any, record: any) => {
      const { userBuyName, networkAddress, offerId } = record;

      if (offerId) {
        // case make offer
        return renderFromColumn(record, storeName);
      }
      return renderNameOrAddress(userBuyName, networkAddress);
    },
  },
  {
    title: t('history.saleDate'),
    dataIndex: 'buyDate',
    key: 'buyDate ',
    sorter: true,
    sortOrder: sortField === 'buyDate' && sortOrder,
    render: (text: any, record: any) => renderDateOptional(record),
    width: '12%',
    ellipsis: true,
  },
];
