import { useEffect, useCallback } from 'react';
import { useAppDispatch } from '@common//customHook/store';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { DEFAULT_GAME_LIMIT, searchPaging } from '@common//constant/airdrop';
import { getListBurnRedeemStart } from 'redux/burn-redeem/slice';

const useBurnRedeemList = ({ status, storeId, themeType }: { status: any; storeId: string; themeType: any }) => {
  const dispatch = useAppDispatch();

  const onFetchBurnRedeemList = useCallback((searchLimit: number) => {
    dispatch(
      getListBurnRedeemStart({
        storeId,
        limit: searchLimit,
        offset: searchPaging.offset,
        status,
      }),
    );
  }, []);

  useEffect(() => {
    onFetchBurnRedeemList(themeType === THEME_TYPE.DEFAULT ? searchPaging.limit : DEFAULT_GAME_LIMIT);
  }, []);

  return {
    onFetchBurnRedeemList,
  };
};

export default useBurnRedeemList;
