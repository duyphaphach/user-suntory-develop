import { useState } from 'react';

import { searchForDiscountCodeApi } from 'services/NFT';

export const useGetDiscount = (sellOrderId: string) => {
  const [discountCodes, setDiscountCodes] = useState<any[]>([]);
  const [tempDiscountCodes, setTempDiscountCodes] = useState<any[]>([]);
  const [highestDiscountCode, setHighestDiscountCode] = useState(null);

  const convertDiscountCodeToOptions = (discountCodes: any[]) => {
    return (discountCodes || []).map(({ discountCode, ...rest }) => ({
      value: discountCode,
      discountCode,
      ...rest,
    }));
  };

  const getListDiscount = (discount: any[]) => {
    const discountSelectOptions = convertDiscountCodeToOptions(discount);
    const maxValue = discountSelectOptions.reduce((acc, cur) => {
      return acc.discountValue >= cur.discountValue ? acc : cur;
    }, 0);

    setHighestDiscountCode(maxValue || undefined);
    setDiscountCodes(discountSelectOptions);
    setTempDiscountCodes(discountSelectOptions);
  };

  const searchForDiscountCode = async (discountCode: any) => {
    try {
      const response = await searchForDiscountCodeApi({ discountCode, sellOrderId });

      if (response?.meta?.code === 0 && response?.data) {
        setDiscountCodes(convertDiscountCodeToOptions([response?.data]));
      } else {
        setDiscountCodes(convertDiscountCodeToOptions(tempDiscountCodes));
      }
    } catch (e) {
      setDiscountCodes(convertDiscountCodeToOptions(tempDiscountCodes));
    }
  };

  return {
    discountCodes,
    getListDiscount,
    searchForDiscountCode,
    highestDiscountCode,
  };
};
