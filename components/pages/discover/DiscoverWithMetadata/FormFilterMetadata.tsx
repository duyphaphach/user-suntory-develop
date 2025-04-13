import { useEffect } from 'react';
import { Col, Row } from 'antd';
import { Form } from 'formik';
import moment from 'moment';

import { DATE_FORMAT_ATTRIBUTES, META_DATA_TYPE } from '@common//constant';
import { useTranslation } from 'react-i18next';
import FilterMetadataItem from './FilterMetadataItem';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { getMsFromTimeStamp } from 'utils';
import { orderBy } from 'lodash';

const FormFilterMetadata = ({
  values,
  isCardanoChain,
  optionStatusCardano,
  optionStatus,
  optionsSellingMethod,
  optionSaleMethod,
  listCollection,
  listMetadata,
  onSearch,
}: any) => {
  const { t } = useTranslation('common');

  useEffect(() => {
    onSearch(values);
  }, [values]);

  const customLabel = (item: any) => {
    const { name, totalNft } = item;
    return (
      <Row justify="space-between" wrap={false} align="middle" gutter={10}>
        <Col>{name}</Col>
        <Col>{totalNft}</Col>
      </Row>
    );
  };

  return (
    <Form className="discover__form default-form">
      <FilterMetadataItem key="status" label={t('discover.form_status')}>
        <FormItem
          name="status"
          placeholder={t('discover.status_placeholder')}
          label={t('discover.form_status')}
          labelClassName="hidden"
          typeInput={TYPE_INPUT.RADIO_GROUP}
          options={isCardanoChain ? optionStatusCardano : optionStatus}
          className="discover_select_status"
        />
      </FilterMetadataItem>
      <FilterMetadataItem key="sellingMethod" label={t('nft_detail.nft_type')}>
        {!isCardanoChain && (
          <FormItem
            name="sellingMethod"
            placeholder={t('discover.status_placeholder')}
            label={t('nft_detail.nft_type')}
            labelClassName="hidden"
            typeInput={TYPE_INPUT.RADIO_GROUP}
            values={values.sellingMethod}
            options={optionsSellingMethod}
            className="discover_select_status"
          />
        )}
      </FilterMetadataItem>
      <FilterMetadataItem key="saleMethod" label={t('discover.saleMethod')}>
        {!isCardanoChain && (
          <FormItem
            name="saleMethod"
            placeholder={t('discover.status_placeholder')}
            label={t('discover.saleMethod')}
            labelClassName="hidden"
            typeInput={TYPE_INPUT.RADIO_GROUP}
            values={values.saleMethod}
            options={optionSaleMethod}
            className="discover_select_status"
          />
        )}
      </FilterMetadataItem>

      <FilterMetadataItem key="priceRange" label={t('discover.priceRange')}>
        <Row
          justify="space-between"
          wrap={false}
          align="middle"
          gutter={[5, 5]}
          className="filter-metadata-item__price-range"
        >
          <Col className="filter-metadata-item__price-container">
            <FormItem
              type="text"
              name="fromPrice"
              placeholder={t('discover.form_from_ph')}
              label={t('discover.form_from_label')}
              maxLength={256}
              typeInput={TYPE_INPUT.NUMBER}
              disabled={values.status === '1'}
              unit="$"
              thousandSeparator={true}
              labelClassName="hidden"
              className="filter-metadata-item__price"
            />
          </Col>
          <Col className="align-center">
            <span>-</span>
          </Col>
          <Col className="filter-metadata-item__price-container">
            <FormItem
              type="text"
              name="toPrice"
              placeholder={t('discover.form_to_ph')}
              label={t('discover.form_to_label')}
              maxLength={256}
              typeInput={TYPE_INPUT.NUMBER}
              disabled={values.status === '1'}
              unit="$"
              thousandSeparator={true}
              labelClassName="hidden"
              className="filter-metadata-item__price"
            />
          </Col>
        </Row>
      </FilterMetadataItem>
      <FilterMetadataItem key="collection" label={t('common.collection')}>
        <FormItem
          name="collection"
          placeholder={t('common.collection')}
          label={t('common.collection')}
          labelClassName="hidden"
          typeInput={TYPE_INPUT.CHECKBOX_GROUP}
          values={values.collection}
          options={listCollection}
          className="discover_select_status"
        />
      </FilterMetadataItem>
      {listMetadata.map((metadataItem: any) => {
        const currentKey = `listMetadata.${metadataItem.name}-${metadataItem.display_type}`;
        let metadataOptions = metadataItem.values;
        if (metadataItem.display_type === META_DATA_TYPE.DATE.value) {
          metadataOptions = metadataItem.values.map((item: any) => ({
            ...item,
            name: moment(getMsFromTimeStamp(item?.name)).format(DATE_FORMAT_ATTRIBUTES),
          }));
        }
        const metadataOptionsSorted = orderBy(metadataOptions, 'name', 'asc');
        return (
          <FilterMetadataItem
            key={currentKey}
            panelKey={currentKey}
            label={metadataItem.name}
            totalValue={metadataItem.values.length}
          >
            <FormItem
              name={currentKey}
              labelClassName="hidden"
              typeInput={TYPE_INPUT.CHECKBOX_GROUP}
              values={values.collection}
              options={metadataOptionsSorted}
              className="discover_select_status"
              showSearch
              customLabel={customLabel}
            />
          </FilterMetadataItem>
        );
      })}
    </Form>
  );
};

export default FormFilterMetadata;
