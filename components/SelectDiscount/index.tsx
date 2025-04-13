import { FC, useEffect, useState } from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'next-i18next';

import FormItem, { TYPE_INPUT } from '../FormItem';
import Discount from 'public/svg/discount.svg';
import { useGetDiscount } from '@common//customHook/discount';
import { useDebounce } from '@common//customHook/useDebounce';
import { DEBOUNCE_SEARCH_TIME, MAX_LENGTH_30, USAGE_LIMIT } from '@common//constant';

const { Paragraph } = Typography;

const SelectDiscount: FC<any> = ({ values, setValues, listDiscount, sellOrderId, setDiscountPercent }) => {
  const { t } = useTranslation('common');

  const [searchValue, setSearchValue] = useState('');

  const { discountCodes, highestDiscountCode, getListDiscount, searchForDiscountCode } = useGetDiscount(sellOrderId);

  const debouncedSearchVal = useDebounce(searchValue, DEBOUNCE_SEARCH_TIME);

  const renderOption = (item: any) => {
    const { discountCode, discountPercent, usageLimit } = item || {};

    return (
      <>
        <Paragraph>{discountCode}</Paragraph>
        {discountPercent ? (
          <div className="sub-content">
            {t('discount.off', { percent: discountPercent })}
            <span>{usageLimit === USAGE_LIMIT.ONE_PER_CUSTOMER && ' - ' + t('discount.onePerCustomer')}</span>
          </div>
        ) : null}
      </>
    );
  };

  const filterOptions = (input: any, option: any) => {
    return option.value?.trim().toLowerCase().indexOf(input?.trim().toLowerCase()) >= 0;
  };

  useEffect(() => {
    getListDiscount(listDiscount);
  }, [listDiscount]);

  useEffect(() => {
    if (debouncedSearchVal) {
      searchForDiscountCode(debouncedSearchVal);
    }
  }, [debouncedSearchVal]);

  useEffect(() => {
    if (highestDiscountCode) {
      setValues(highestDiscountCode);
    }
  }, [highestDiscountCode]);

  const onSearch = (value: string) => {
    if (value.length > MAX_LENGTH_30) {
      return;
    }

    setSearchValue(value.trim().toUpperCase());
  };

  const setCurrentDiscountValue = (value: any) => {
    const currentOption = discountCodes.filter((option) => option.value === value);
    const currentDiscountPercent = currentOption?.[0]?.discountPercent;

    setDiscountPercent(currentDiscountPercent);
  };

  return (
    <FormItem
      name="discountCode"
      options={discountCodes}
      values={values?.discountCode}
      dropdownClassName="default-form__dropdown discount-form__dropdown"
      className="default-form__select discount-form__select"
      typeInput={TYPE_INPUT.SELECT}
      optionRender={renderOption}
      showSearch
      filterOption={filterOptions}
      prefix={<img src={Discount} alt="" />}
      placeholder={t('discount.discountCodePlaceholder')}
      onSearch={onSearch}
      searchValue={searchValue}
      onSelect={setCurrentDiscountValue}
      allowClear
      onClear={() => setDiscountPercent(null)}
    />
  );
};

export default SelectDiscount;
