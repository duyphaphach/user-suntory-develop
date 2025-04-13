export const purchaseHistoryDataSource = (purchaseHistories: any, currentParamsTable: any) =>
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
      paidAmount,
      shippingInfo,
      paymentType,
      paidAmountFiat,
      urlCode,
      sellOrderId,
    } = item || {};
    const { currentPage, limit } = currentParamsTable || {};

    return {
      key: index,
      no: (currentPage - 1) * limit + index + 1,
      nftName,
      imageUrl,
      price,
      paidAmount,
      quantity,
      gasfee,
      createdAt: createdAt ?? null,
      detail: { txId, shippingInfo },
      subTotal,
      type,
      currencyName,
      imageUrlS,
      paymentType,
      paidAmountFiat,
      urlCode,
      sellOrderId,
    };
  });

export const airdropHistoryDataSource = (airdropHistories: any, currentParamsTable: any) =>
  airdropHistories?.data?.map((item: any, index: number) => {
    const {
      airdropImageUrl,
      airdropName,
      airdropUrlCode,
      claimedDate,
      nftId,
      nftImageUrl,
      nftName,
      nftUrlCode,
      quantity,
      txId,
      shippingInfo,
    } = item || {};
    const { currentPage, limit } = currentParamsTable || {};
    return {
      key: index,
      no: (currentPage - 1) * limit + index + 1,
      nft: { nftId, imageUrl: nftImageUrl, nftName, urlCode: nftUrlCode },
      airdrop: { imageUrl: airdropImageUrl, nftName: airdropName, urlCode: airdropUrlCode },
      quantity,
      claimedDate: claimedDate ?? null,
      detail: { txId, shippingInfo },
    };
  });

export const redeemHistoryDataSource = (burnRedeemHistory: any, currentParamsTable: any) =>
  burnRedeemHistory?.data?.map((item: any, index: number) => {
    const {
      burnRedeemName,
      burnRedeemImageUrl,
      burnRedeemUrlCode,
      nftId,
      quantity,
      redeemDate,
      redeemNftImageUrl,
      redeemNftImageUrlS,
      redeemNftName,
      txId,
      urlCode,
    } = item || {};
    const { currentPage, limit } = currentParamsTable || {};
    return {
      key: index,
      no: (currentPage - 1) * limit + index + 1,
      nft: { nftId, imageUrl: redeemNftImageUrl || redeemNftImageUrlS, nftName: redeemNftName, urlCode },
      event: { imageUrl: burnRedeemImageUrl, nftName: burnRedeemName, urlCode: burnRedeemUrlCode },
      quantity,
      redeemDate,
      detail: { txId, id: burnRedeemUrlCode },
    };
  });
