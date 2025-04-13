import { LOADMORE_LIMIT } from '@common//constant';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import useCardanoChain from '@common//customHook/useCardanoChain';
import { useEffect, useCallback } from 'react';
import { getMyBoxStart } from 'redux/box/slice';
import { selectAccountCardano } from 'redux/home/selector';
import { getListMyNFTStart } from 'redux/nft/slice';
import { selectIsCardanoChain } from 'redux/preference/selector';

export const searchPaging = {
  limit: LOADMORE_LIMIT,
  offset: 0,
};

const useMyNftData = (account: string | null | undefined, token: string, condition: any) => {
  const dispatch = useAppDispatch();
  const accountCardano = useAppSelector(selectAccountCardano);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const onFetchMyNft = ({ searchLimit, name, status }: any) => {
    if ((isCardanoChain && accountCardano && token) || (!isCardanoChain && token)) {
      dispatch(
        getListMyNFTStart({
          name,
          status,
          limit: searchLimit,
          offset: searchPaging.offset,
        }),
      );
    }
  };

  useEffect(() => {
    onFetchMyNft({ ...condition, searchLimit: searchPaging.limit });
  }, [account && token]);

  useEffect(() => {
    if (isCardanoChain && accountCardano) {
      onFetchMyNft({ ...condition, searchLimit: searchPaging.limit });
    }
  }, [accountCardano && token]);

  return {
    onFetchMyNft,
  };
};

export default useMyNftData;

export const useMyBox = (account: string | null | undefined, token: string, condition: any) => {
  const dispatch = useAppDispatch();

  const onFetchMyBox = useCallback(
    ({ searchLimit, name, status }) => {
      if (account && token) {
        dispatch(
          getMyBoxStart({
            name,
            status,
            limit: searchLimit,
            offset: searchPaging.offset,
          }),
        );
      }
    },
    [account, token],
  );

  useEffect(() => {
    onFetchMyBox({ ...condition, searchLimit: searchPaging.limit });
  }, [account && token]);

  return {
    onFetchMyBox,
  };
};
