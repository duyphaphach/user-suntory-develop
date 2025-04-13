import { get } from 'lodash';
import { useEffect, useState } from 'react';
import { selectStorePlanString } from 'redux/preference/selector';

import { FEATURE_PLAN, UNLIMITED_DATA } from '../constant/subcriptionPlan';
import { useAppSelector } from './store';

export const useNftCreationWithPlan = ({
  fetchTotal,
  totalNftCreation,
}: {
  fetchTotal?: boolean;
  totalNftCreation?: number;
}) => {
  // const storeId = useAppSelector(selectStoreId);

  // const { enableFeature } = useCheckFeatureWithPlan({
  //   featureKey: FEATURE_KEY.NFT_CREATION,
  //   checkTotal: true,
  //   checkBoolean: false,
  //   totalData: totalNftCreation,
  //   fetchData: fetchTotal
  //     ? async () => {
  //         try {
  //           const res = await getTotalNftCreationStore({ storeId });
  //           return get(res, 'data.count') || 0;
  //         } catch (e) {
  //           console.log(e);
  //           return 0;
  //         }
  //       }
  //     : '',
  // });
  // return {
  //   enableFeatureCreateNft: enableFeature,
  // };
  return {
    enableFeatureCreateNft: true,
  };
};

export const useCollectionCreationWithPlan = ({
  fetchTotal,
  totalCollectionCreation,
}: {
  fetchTotal?: boolean;
  totalCollectionCreation?: number;
}) => {
  // const storeId = useAppSelector(selectStoreId);
  // const { enableFeature } = useCheckFeatureWithPlan({
  //   featureKey: FEATURE_KEY.COLLECTION_CREATION,
  //   checkTotal: true,
  //   checkBoolean: false,
  //   totalData: totalCollectionCreation,
  //   fetchData: fetchTotal
  //     ? async () => {
  //         try {
  //           const res = await getTotalCollectionCreationStore({ storeId });
  //           return get(res, 'data.count') || 0;
  //         } catch (e) {
  //           console.log(e);
  //           return 0;
  //         }
  //       }
  //     : '',
  // });
  // return {
  //   enableFeatureCreateCollection: enableFeature,
  // };
  return {
    enableFeatureCreateCollection: true,
  };
};

export const useCheckFeatureWithPlan = ({
  featureKey,
  checkTotal, // check feature with number of data
  checkBoolean, // check feature with boolean data (true or false)
  fetchData,
  totalData,
}: {
  featureKey: string;
  checkTotal?: boolean;
  fetchData?: any;
  totalData?: number;
  checkBoolean?: boolean;
}) => {
  // const storePlanString = useAppSelector(selectStorePackageString);
  // const [enableFeature, setEnableFeature] = useState<any>(null); // init: null, after set: true | false
  // const [maxValue, setMaxValue] = useState<any>(null);
  // useEffect(() => {
  //   if (checkTotal) {
  //     const checkTotalWithFetchData = async () => {
  //       const totalDataFetched = await fetchData();
  //       setEnableFeature(totalDataFetched < maxData);
  //     };

  //     const maxData = get(FEATURE_PLAN, [storePlanString, featureKey]);
  //     setMaxValue(maxData);
  //     if (maxData === UNLIMITED_DATA) {
  //       setEnableFeature(true);
  //       return;
  //     }
  //     if (maxData === 0) {
  //       setEnableFeature(false);
  //       return;
  //     }

  //     if (fetchData) {
  //       // case fetch total nft here
  //       // fetch total number nft of store
  //       checkTotalWithFetchData();
  //       return;
  //     } else {
  //       // case have total nft data
  //       setEnableFeature((totalData || 0) < maxData);
  //     }
  //   } else if (checkBoolean) {
  //     const isEnableFeature = get(FEATURE_PLAN, [storePlanString, featureKey]);
  //     setEnableFeature(isEnableFeature);
  //   }
  // }, [featureKey, checkTotal, totalData, checkBoolean]);
  // return {
  //   enableFeature,
  //   maxValue,
  // };
  return {
    enableFeature: true,
    maxValue: UNLIMITED_DATA,
  };
};
