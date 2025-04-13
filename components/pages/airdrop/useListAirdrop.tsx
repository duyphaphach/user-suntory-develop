import { useEffect, useCallback } from 'react';
import { useAppDispatch } from '@common//customHook/store';
import { getListAirdropEventStart } from 'redux/airdrop/slice';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { DEFAULT_GAME_LIMIT, searchPaging } from '@common//constant/airdrop';

const useListAirDrop = ({ status, storeId, themeType }: { status: any; storeId: string; themeType: any }) => {
  const dispatch = useAppDispatch();

  const onFetchListAirdrop = useCallback((searchLimit: number) => {
    dispatch(
      getListAirdropEventStart({
        storeId: storeId,
        limit: searchLimit,
        offset: searchPaging.offset,
        status: status,
      }),
    );
  }, []);

  useEffect(() => {
    onFetchListAirdrop(themeType === THEME_TYPE.DEFAULT ? searchPaging.limit : DEFAULT_GAME_LIMIT);
  }, []);

  return {
    onFetchListAirdrop,
  };
};

export default useListAirDrop;
