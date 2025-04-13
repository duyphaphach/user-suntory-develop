import { useAppDispatch } from '@common//customHook/store';
import { useEffect } from 'react';
import { getListOwnerNftStart } from 'redux/nft/slice';

export const searchPaging = {
  limit: 10,
  offset: 0,
};

const useListOwner = (nftId: string, init?: boolean) => {
  const dispatch = useAppDispatch();

  const onFetchListOwner = (newLimit: number) => {
    if (nftId) {
      dispatch(
        getListOwnerNftStart({
          limit: newLimit,
          offset: searchPaging.offset,
          nftId,
        }),
      );
    }
  };

  useEffect(() => {
    if (init) {
      onFetchListOwner(searchPaging.limit);
    }
  }, [nftId]);

  return {
    onFetchListOwner,
  };
};

export default useListOwner;
