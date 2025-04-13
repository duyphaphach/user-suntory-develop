import { ACTIVITY_TYPE } from '@common//constant';
export const activityHistoryFilter = (t: any) => [
  {
    title: t('common.all'),
    key: ACTIVITY_TYPE.ALL,
    content: '',
  },
  {
    title: t('common.sale'),
    key: ACTIVITY_TYPE.SALE,
    content: '',
  },
  // {
  //   title: t('common.offer'),
  //   key: ACTIVITY_TYPE.OFFER,
  //   content: '',
  // },
  // {
  //   title: t('common.bid'),
  //   key: ACTIVITY_TYPE.BID,
  //   content: '',
  // },
  // {
  //   title: t('airdrop.airdrop'),
  //   key: ACTIVITY_TYPE.AIRDROP,
  //   content: '',
  // },
  // {
  //   title: t('redeem.burnRedeem'),
  //   key: ACTIVITY_TYPE.BURN_REDEEM,
  //   content: '',
  // },
];

export const activityDataSource = (purchaseHistories: any, currentParamsTable: any) =>
  purchaseHistories?.records?.map((item: any, index: number) => {
    const {
      price,
      nftName,
      imageUrl,
      quantity,
      gasfee,
      createdAt,
      subTotal,
      type,
      txId,
      currencyName,
      imageUrlS,
      userBuyName,
      buyDate,
      artistNickName,
    } = item || {};
    const { currentPage, limit } = currentParamsTable || {};

    return {
      key: index,
      no: (currentPage - 1) * limit + index + 1,
      nftName,
      imageUrl,
      price,
      quantity,
      gasfee,
      createdAt: createdAt ?? null,
      detail: txId,
      subTotal,
      type,
      currencyName,
      imageUrlS,
      userBuyName,
      buyDate,
      artistNickName,
    };
  });
