import { useAppDispatch } from '@common//customHook/store';
import { useState } from 'react';
import { getCategoryData } from 'redux/home-data/slice';

export const useCategoryData = () => {
  const dispatch = useAppDispatch();

  const [draftCategory, setDraftCategory] = useState<any>({});
  const [categoryDataList, setCategoryDataList] = useState([]);

  const getCategorySuccess = (payload: any) => {
    const { records } = payload || {};

    setCategoryDataList(records || []);
    if (records && records.length) {
      const draftCategory: any[] = [];
      payload.records.forEach((category: any) => {
        draftCategory[category._id] = category;
      });

      setDraftCategory(draftCategory);
    }
  };

  const getCategories = async (params: any) => {
    dispatch(
      getCategoryData({
        params,
        callback: (response: any) => {
          if (!response) {
            getCategorySuccess({ records: [] });
            return;
          }

          if (response?.meta?.code === 0) {
            getCategorySuccess(response?.data);
          } else {
            getCategorySuccess({ records: [] });
          }
        },
      }),
    );
  };

  return { getCategories, categoryDataList, setCategoryDataList, draftCategory };
};
