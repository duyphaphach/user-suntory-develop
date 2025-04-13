import { useAppDispatch } from '@common//customHook/store';
import { useEffect, useCallback } from 'react';
import { getListBidStart } from 'redux/nft/slice';
import { OFFER_TYPE } from '@common//constant/auction';

export const searchPaging = {
  limit: 10,
  offset: 0,
};

const useListBid = (nft: any) => {
  const dispatch = useAppDispatch();

  const sellOrderId = nft?.sellOrder?.sellOrderId;

  const onFetchListBid = useCallback(
    (searchLimit: number) => {
      if (sellOrderId) {
        dispatch(
          getListBidStart({
            data: {
              limit: searchLimit,
              offset: searchPaging.offset,
              sellOrderId,
              type: OFFER_TYPE.BID,
            },
          }),
        );
      }
    },
    [sellOrderId],
  );

  useEffect(() => {
    onFetchListBid(searchPaging.limit);
  }, [sellOrderId]);

  return {
    onFetchListBid,
  };
};

export default useListBid;
