import { FC } from 'react';
import { Row, Col } from 'antd';
import { FormikProps } from 'formik';
import { useTranslation } from 'next-i18next';

import {
  MAX_LENGTH_1000,
  MAX_LENGTH_254,
  MAX_LENGTH_32,
  MAX_LENGTH_EMAIL_INPUT,
  MAX_LENGTH_PHONE_NUMBER,
} from '@common//constant';
import FormItem, { TYPE_INPUT } from '../FormItem';
import listCountry from 'common/data/country.json';
import { selectFilterOptionPhoneAndRegion } from 'utils';

const listRegion = listCountry.map((item) => ({
  value: item.code,
  name: item.name,
}));

const listPrefixPhoneNumber = listCountry.map((item) => ({
  value: item.code,
  name: item.dial_code,
}));

const ShippingForm: FC<any> = ({ setFieldValue, onBlur }) => {
  const { t } = useTranslation('common');

  const onChangeRegionPrefix = ({ form, val }: { form: FormikProps<any>; val: any }) => {
    form.setFieldValue('prefixPhoneNumber', val);
    form.setFieldValue('country', val);
  };

  return (
    <>
      <FormItem
        name="email"
        placeholder={t('my_account.placeholder_email')}
        label={t('my_account.text_email')}
        labelClassName="my-account__row__title"
        maxLength={MAX_LENGTH_EMAIL_INPUT}
        onBlur={onBlur(setFieldValue)}
        required
      />

      <FormItem
        name="country"
        label={t('common.country')}
        labelClassName="my-account__row__title"
        required
        placeholder={t('my_account.countryPlaceholder')}
        typeInput={TYPE_INPUT.SELECT}
        options={listRegion}
        onChange={onChangeRegionPrefix}
        className="default-form__select"
        showSearch
        filterOption={selectFilterOptionPhoneAndRegion}
        dropdownMatchSelectWidth
      />

      <Row gutter={12} justify="space-between" align="top" className="form-item">
        <Col xs={11} sm={11} md={6}>
          <FormItem
            name="prefixPhoneNumber"
            label={`${t('common.phoneNumber')} *`}
            typeInput={TYPE_INPUT.SELECT}
            options={listPrefixPhoneNumber}
            labelClassName="my-account__row__title white-space-nowrap"
            placeholder={'+00'}
            className="default-form__select"
            containerClassName="w-100"
            onChange={onChangeRegionPrefix}
            showSearch
            filterOption={selectFilterOptionPhoneAndRegion}
            dropdownMatchSelectWidth
          />
        </Col>
        <Col xs={13} sm={13} md={18}>
          <FormItem
            name="phoneNumber"
            label={
              <span className="my-account__row__title" style={{ visibility: 'hidden' }}>
                {t('common.phoneNumberLabel')}
              </span>
            }
            placeholder={t('my_account.phoneNumberPlaceholder')}
            typeInput={TYPE_INPUT.NUMBER}
            containerClassName="w-100"
            decimalScale={0}
            maxLength={MAX_LENGTH_PHONE_NUMBER}
          />
        </Col>
      </Row>

      <FormItem
        name="city"
        placeholder={t('my_account.placeholderCity')}
        label={t('common.city')}
        labelClassName="my-account__row__title"
        maxLength={MAX_LENGTH_254}
        onBlur={onBlur(setFieldValue)}
        required
      />

      <Row gutter={12} justify="space-between" align="top" className="form-item">
        <Col span={12}>
          <FormItem
            name="state"
            placeholder={t('my_account.placeholderState')}
            label={t('common.state')}
            labelClassName="my-account__row__title"
            maxLength={MAX_LENGTH_254}
            onBlur={onBlur(setFieldValue)}
            containerClassName="w-100"
            required
          />
        </Col>
        <Col span={12}>
          <FormItem
            name="zipCode"
            placeholder={t('my_account.placeholderZipCode')}
            label={t('common.zipCode')}
            labelClassName="my-account__row__title"
            maxLength={MAX_LENGTH_32}
            onBlur={onBlur(setFieldValue)}
            containerClassName="w-100"
            required
          />
        </Col>
      </Row>

      <FormItem
        name="streetAddress"
        placeholder={t('my_account.placeholderStreet')}
        label={t('common.streetAddress')}
        labelClassName="my-account__row__title"
        maxLength={MAX_LENGTH_1000}
        onBlur={onBlur(setFieldValue)}
        required
      />
    </>
  );
};

export default ShippingForm;
