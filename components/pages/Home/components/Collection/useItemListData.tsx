import { useAppDispatch } from '@common//customHook/store';
import { useState } from 'react';
import { getProductData } from 'redux/home-data/slice';

export const useItemListData = () => {
  const dispatch = useAppDispatch();

  const [itemList, setItemList] = useState<any>([]);

  const getItem = async (params: any) => {
    dispatch(
      getProductData({
        params,
        callback: (response: any) => {
          if (!response) {
            setItemList([]);
            return;
          }

          if (response?.meta?.code === 0) {
            if (response?.data?.records?.length) {
              setItemList(response?.data.records);
            } else {
              setItemList([]);
            }
          } else {
            setItemList([]);
          }
        },
      }),
    );
  };

  return { itemList, getItem, setItemList };
};
