import { useTranslation } from 'next-i18next';
import { Select, Row, Col } from 'antd';
import InfiniteScroll from 'react-infinite-scroller';
import cx from 'classnames';

import ListItem from 'components/ListItem';
import ArrowDown from 'public/svg/arrowDown';
import FilterMetadata from './FilterMetadata';
import { useEffect, useState } from 'react';
import { getListCollectionApi } from 'services/collection';
import { getListMetadataApi } from 'services/Config';
import NfityButtonComponent from '@components//Base/Button';
import { buttonSecondary } from '@common//constant/buttonConfig';
import { hideLowerCasePropsVal } from 'utils/filterMetadata';

const { Option } = Select;

const DiscoverWithMetadata = ({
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
  const [showFilter, setShowFilter] = useState(true);
  const [listCollection, setListCollection] = useState([]);
  const [listMetadata, setListMetadata] = useState([]);

  const toggleFilter = () => {
    setShowFilter(!showFilter);
  };

  useEffect(() => {
    const getListCollection = async () => {
      try {
        const res = await getListCollectionApi({ limit: 9999, offset: 0 });
        if (res?.meta?.code === 0) {
          const records = res?.data?.records;
          setListCollection((records || []).map((item: any) => ({ ...item, value: item._id })));
        }
      } catch (e) {
        console.log('e', e);
      }
    };
    const getListMetadata = async () => {
      try {
        const res = await getListMetadataApi();
        if (res?.meta?.code === 0) {
          const records = res?.data?.record;
          const listMetadataStandard = res?.data?.listMetadataStandard || [];
          const listPropNameFilter = listMetadataStandard
            .filter((item: any) => item.showFilter)
            .map((item: any) => item.name);
          setListMetadata(
            (records || [])
              .map((item: any) => ({ ...item, value: item.trait_type, values: hideLowerCasePropsVal(item.values) }))
              .filter((item: any) => listPropNameFilter.includes(item.trait_type)),
          );
        }
      } catch (e) {
        console.log('e', e);
      }
    };
    getListCollection();
    getListMetadata();
  }, []);

  return (
    <>
      <div
        className={cx('discover__select form-item discover__select--with-metadata', {
          'discover__select--filter': showFilter,
        })}
      >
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
        <div className="discover__filter" onClick={toggleFilter}>
          {!!filterCount ? <span className="discover__filter--count">{filterCount}</span> : null}
          {t('discover.select_filter')}
        </div>
      </div>
      <Row wrap={false} gutter={50} className="discover__filter-metadata--container">
        <Col className={cx('discover__filter-metadata', { 'discover__filter-metadata--hidden': !showFilter })}>
          <FilterMetadata
            searchParam={searchParam}
            onSearch={onSearch}
            formikRef={formikRef}
            isCardanoChain={isCardanoChain}
            optionStatusCardano={optionStatusCardano}
            optionStatus={optionStatus}
            optionsSellingMethod={optionsSellingMethod}
            optionSaleMethod={optionSaleMethod}
            listCollection={listCollection}
            listMetadata={listMetadata}
            onClearData={onClearData}
          />
        </Col>

        <Col className="discover__filter-metadata__list">
          <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore}>
            <ListItem
              list={listSearchData}
              titleNodata={t('discover.nodata')}
              hasMore={hasMore}
              showFilterMetadata={showFilter}
            />
          </InfiniteScroll>
        </Col>
      </Row>
    </>
  );
};

export default DiscoverWithMetadata;
