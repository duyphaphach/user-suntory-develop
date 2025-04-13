import { useAppDispatch } from '@common//customHook/store';
import { useState } from 'react';
import { getCollectionData } from 'redux/home-data/slice';

export const useCollectionData = () => {
  const dispatch = useAppDispatch();

  const [draftCollection, setDraftCollection] = useState<any>({});
  const [collectionDataList, setCollectionDataList] = useState([]);

  const getCollectionSuccess = (payload: any) => {
    const { records } = payload || {};

    setCollectionDataList(records || []);
    if (records && records.length) {
      const draftCollection: any[] = [];
      payload.records.forEach((collection: any) => {
        draftCollection[collection._id] = collection;
      });

      setDraftCollection(draftCollection);
    }
  };

  const getCollections = async (params: any) => {
    dispatch(
      getCollectionData({
        params,
        callback: (response: any) => {
          if (!response) {
            getCollectionSuccess({ records: [] });
            return;
          }

          if (response?.meta?.code === 0) {
            getCollectionSuccess(response?.data);
          } else {
            getCollectionSuccess({ records: [] });
          }
        },
      }),
    );
  };

  return { getCollections, collectionDataList, setCollectionDataList, draftCollection };
};
