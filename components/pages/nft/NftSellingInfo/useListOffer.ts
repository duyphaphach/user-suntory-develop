import { OFFER_TYPE } from '@common//constant/auction';
import { useAppDispatch } from '@common//customHook/store';
import { useEffect, useCallback } from 'react';
import { getListOfferSellOrderStart } from 'redux/nft/slice';

export const searchPaging = {
  limit: 10,
  offset: 0,
};

const useListOffer = (nft: any) => {
  const dispatch = useAppDispatch();

  const sellOrderId = nft?.sellOrder?.sellOrderId;

  const onFetchListOffer = useCallback(
    (searchLimit: number) => {
      if (sellOrderId) {
        dispatch(
          getListOfferSellOrderStart({
            data: {
              limit: searchLimit,
              offset: searchPaging.offset,
              sellOrderId,
              type: OFFER_TYPE.OFFER,
            },
          }),
        );
      }
    },
    [sellOrderId],
  );

  useEffect(() => {
    onFetchListOffer(searchPaging.limit);
  }, [sellOrderId]);

  return {
    onFetchListOffer,
  };
};

export default useListOffer;
