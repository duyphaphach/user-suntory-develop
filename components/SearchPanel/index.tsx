import { FC, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import { Col, Row, Button } from 'antd';
import { MAX_LENGTH_SEARCH_INPUT } from '@common//constant';
import { Formik } from 'formik';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import IconReset from 'public/svg/iconReset';
import { isEmpty, trim } from 'lodash';
import cx from 'classnames';
import { useAppSelector } from '@common//customHook/store';
import { selectIsCardanoChain } from 'redux/preference/selector';

const SearchPanel: FC<{
  onSearch: any;
  onFilter?: any;
  selectOptions?: any;
  onReset?: any;
  initialValues?: any;
  typePlaceholder?: string;
  searchOnly?: boolean;
  className?: any;
  noReset?: boolean;
  searchPlaceholder?: string;
  filterType?: boolean;
  selectTypeOptions?: any;
  statusPlaceholder?: any;
}> = ({
  onSearch,
  onFilter,
  selectOptions = [],
  onReset,
  initialValues = {
    name: '',
    status: null,
  },
  typePlaceholder,
  searchOnly,
  className,
  noReset,
  searchPlaceholder,
  filterType,
  selectTypeOptions = [],
  statusPlaceholder,
}) => {
  const { t } = useTranslation('common');
  const formikRef = useRef<any>(null);
  const searchInputRef = useRef<any>(null);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const handleSearch = (value: any) => {
    if (!onSearch) {
      return;
    }

    onSearch(trim(value));
    searchInputRef?.current?.blur();
    formikRef.current?.setFieldValue('name', trim(value));
  };

  const handleFilter = (setFieldValue: any) => (value: any) => {
    if (!onFilter) {
      return;
    }
    const { val, field } = value;
    onFilter(val, field.name);
    setFieldValue(field.name, val);
  };

  const handleReset = (data: any) => {
    if (!onReset) {
      return;
    }

    onReset(data);
  };

  return (
    <Formik onSubmit={handleSearch} initialValues={initialValues} onReset={handleReset} innerRef={formikRef}>
      {({ setFieldValue, values, handleReset }) => (
        <Row gutter={[16, 8]} className={cx('search-panel default-form', className)}>
          <Col xs={24} md={12} lg={12} className="search-panel__column-search">
            <FormItem
              name="name"
              placeholder={searchPlaceholder || t('nft_detail.placeholder_search')}
              enterButton={t('nft_detail.text_search')}
              onSearch={handleSearch}
              value={values.name}
              maxLength={MAX_LENGTH_SEARCH_INPUT}
              typeInput={TYPE_INPUT.SEARCH}
              autoFocusRef={searchInputRef}
            />
          </Col>
          {!searchOnly && (
            <>
              {!isEmpty(selectOptions) && (
                <Col xs={noReset || filterType ? 24 : 20} md={6} lg={5}>
                  <FormItem
                    name="status"
                    value={values.status}
                    placeholder={statusPlaceholder || t('nft_detail.placeholder_select_status')}
                    containerClassName="select-status"
                    dropdownClassName="search-panel__dropdown"
                    virtual={false}
                    typeInput={TYPE_INPUT.SELECT}
                    onChange={handleFilter(setFieldValue)}
                    options={selectOptions}
                  />
                </Col>
              )}
              {filterType && !isEmpty(selectTypeOptions) && (
                <Col xs={noReset ? 24 : 20} md={6} lg={5}>
                  <FormItem
                    name="type"
                    value={values.type}
                    placeholder={typePlaceholder || t('nft_detail.placeholder_select_type')}
                    containerClassName="select-status"
                    dropdownClassName="search-panel__dropdown"
                    virtual={false}
                    typeInput={TYPE_INPUT.SELECT}
                    onChange={handleFilter(setFieldValue)}
                    options={selectTypeOptions}
                  />
                </Col>
              )}
            </>
          )}
          {!noReset && (
            <Col xs={4} md={2}>
              <Button htmlType="reset" className="button-reset" icon={<IconReset />} onClick={handleReset} />
            </Col>
          )}
        </Row>
      )}
    </Formik>
  );
};

export default SearchPanel;
