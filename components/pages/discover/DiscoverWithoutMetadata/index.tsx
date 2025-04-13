import { useTranslation } from 'next-i18next';
import { Select, Collapse, Row, Col } from 'antd';
import { Formik, Form } from 'formik';
import InfiniteScroll from 'react-infinite-scroller';

import FormItem, { TYPE_INPUT } from 'components/FormItem';
import ListItem from 'components/ListItem';
import ArrowDown from 'public/svg/arrowDown';
import IconFilter from 'public/svg/icon_filter';
import NfityButtonComponent from '@components//Base/Button';
import { buttonSecondary, defaultButton } from '@common//constant/buttonConfig';

const { Option } = Select;
const { Panel } = Collapse;

const DiscoverWithoutMetadata = ({
  sortItem,
  getSortValue,
  sortOptions,
  filterCount,
  setActiveKey,
  activeKey,
  searchParam,
  onSearch,
  formikRef,
  isCardanoChain,
  optionStatusCardano,
  optionStatus,
  optionsSellingMethod,
  optionSaleMethod,
  loadMore,
  hasMore,
  listSearchData,
  onClearData,
}: any) => {
  const { t } = useTranslation('common');
  return (
    <>
      <div className="discover__select form-item">
        <Select
          placeholder={t('discover.select_sort')}
          className="sort_item"
          onChange={sortItem}
          suffixIcon={<ArrowDown />}
          value={getSortValue()}
          getPopupContainer={(trigger: any) => trigger.parentElement}
        >
          {sortOptions.map(({ title, value }: any) => (
            <Option key={value} value={value}>
              {t(title)}
            </Option>
          ))}
        </Select>
        <div className="discover__filter" onClick={() => setActiveKey((state: any) => !state)}>
          {!!filterCount ? <span className="discover__filter--count">{filterCount}</span> : <IconFilter />}
          {t('discover.select_filter')}
        </div>
      </div>
      <Collapse bordered={false} activeKey={[`${activeKey}`]} className="discover__collapse">
        <Panel header="" showArrow={false} key="true">
          <Formik initialValues={searchParam} onSubmit={onSearch} enableReinitialize innerRef={formikRef}>
            {({ values }) => (
              <Form className="discover__form default-form">
                <Row gutter={[16, 16]} wrap justify="space-between" className="discover__form__filter">
                  <Col xs={24} xl={7}>
                    <Row gutter={[30, 16]}>
                      <Col xs={24} sm={12} className="col-price">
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
                        />
                      </Col>
                      <Col xs={24} sm={12}>
                        <FormItem
                          type="text"
                          name="toPrice"
                          placeholder={t('discover.form_to_ph')}
                          label={t('discover.form_to_label')}
                          labelClassName="login__form__password__label"
                          maxLength={256}
                          typeInput={TYPE_INPUT.NUMBER}
                          disabled={values.status === '1'}
                          unit="$"
                          thousandSeparator={true}
                        />
                      </Col>
                    </Row>
                  </Col>

                  <Col xs={24} xl={10}>
                    <Row gutter={[16, 16]}>
                      <Col xs={24} sm={8}>
                        <FormItem
                          name="status"
                          placeholder={t('discover.status_placeholder')}
                          label={t('discover.form_status')}
                          labelClassName="login__form__password__label"
                          typeInput={TYPE_INPUT.SELECT}
                          values={values.status}
                          options={isCardanoChain ? optionStatusCardano : optionStatus}
                          className="discover_select_status"
                        />
                      </Col>
                      {!isCardanoChain && (
                        <Col xs={24} sm={8}>
                          <FormItem
                            name="sellingMethod"
                            placeholder={t('discover.status_placeholder')}
                            label={t('nft_detail.nft_type')}
                            labelClassName="login__form__password__label"
                            typeInput={TYPE_INPUT.SELECT}
                            values={values.sellingMethod}
                            options={optionsSellingMethod}
                            className="discover_select_status"
                          />
                        </Col>
                      )}
                      {!isCardanoChain && (
                        <Col xs={24} sm={8}>
                          <FormItem
                            name="saleMethod"
                            placeholder={t('discover.status_placeholder')}
                            label={t('discover.saleMethod')}
                            labelClassName="login__form__password__label white-space-nowrap"
                            typeInput={TYPE_INPUT.SELECT}
                            values={values.saleMethod}
                            options={optionSaleMethod}
                            className="discover_select_status"
                          />
                        </Col>
                      )}
                    </Row>
                  </Col>

                  <Col xl={7} className="discover__form--button">
                    <NfityButtonComponent
                      type="submit"
                      data={{
                        ...defaultButton,
                        fontSize: 16,
                      }}
                    >
                      {t('discover.form_btnApply')}
                    </NfityButtonComponent>
                    <NfityButtonComponent
                      handleOnClick={onClearData}
                      className="ant-btn-ghost"
                      data={{
                        ...buttonSecondary,
                      }}
                    >
                      {t('discover.form_btnClear')}
                    </NfityButtonComponent>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </Panel>
      </Collapse>
      <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore}>
        <ListItem list={listSearchData} titleNodata={t('discover.nodata')} hasMore={hasMore} />
      </InfiniteScroll>
    </>
  );
};

export default DiscoverWithoutMetadata;
