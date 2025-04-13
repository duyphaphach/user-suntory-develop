import { useState, useMemo, useEffect, useRef } from 'react';
import { withTranslation, useTranslation } from 'next-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, A11y } from 'swiper';
import { Typography } from 'antd';
import { GetServerSideProps } from 'next';
import cx from 'classnames';
import { animateScroll } from 'react-scroll';
import { isEmpty, isNil, omit } from 'lodash';

import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { filterStart, categoryStart, categorySuccess, getCategoryId } from 'redux/discover/slice';
import { getStatusDiscover } from 'redux/layout/slice';
import Layout from 'components/Layout';
import { getLinkImgUrl } from 'utils';
import { selectHaveFilterMetadata, selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';
import { LOADMORE_LIMIT, OPTIONS_SALE_METHODS, OPTIONS_SELLING_METHOD, SELL_STATUS } from '@common//constant';
import { selectPreviousPathName, selectPositionScrollTop } from 'redux/layout/selector';
import EllipsisText from '@components//EllipsisText';
import { WEB_URL } from '@common//constant/url';
import withServerSideProps from 'hoc/serverSideProps';
import DiscoverWithMetadata from '@components//pages/discover/DiscoverWithMetadata';
import DiscoverWithoutMetadata from '@components//pages/discover/DiscoverWithoutMetadata';
import { getIdFromVal, getValFromId } from 'utils/filterMetadata';

const scroll = animateScroll;

SwiperCore.use([Navigation, A11y]);

const { Title } = Typography;
export const breakpoints = {
  0: {
    slidesPerView: 3,
  },
  768: {
    slidesPerView: 7,
  },
  1367: {
    slidesPerView: 8.5,
  },
};

const sortOptions = [
  {
    title: 'discover.select_fromAtoZ',
    value: 'name',
  },
  {
    title: 'discover.select_fromZtoA',
    value: '-name',
  },
  {
    title: 'discover.select_priceLowToHigh',
    value: 'price',
  },
  {
    title: 'discover.select_priceHighToLow',
    value: '-price',
  },
];

function Discover() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const [activeKey, setActiveKey] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [hasScroll, setHasScroll] = useState(false);

  const [listSearchData, setListSearchData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCount, setFilterCount] = useState(0);
  const formikRef = useRef<any>(null);
  const timeout = useRef<any>(null);
  const pendingTimout = useRef<any>(null);

  const [formValue, setFormValue] = useState<any>({});

  const searchParam = useMemo<any>(
    () => ({
      fromPrice: '',
      toPrice: '',
      status: undefined,
      sortField: '',
      sortType: undefined,
      categoriesId: '',
      saleMethod: undefined,
      sellingMethod: undefined,
    }),
    [],
  );
  const searchPaging = useMemo<any>(
    () => ({
      limit: LOADMORE_LIMIT,
      offset: 0,
    }),
    [],
  );
  const optionStatus = [
    {
      name: t('discover.status_all'),
      value: '0',
    },
    {
      name: t('discover.status_on_sale'),
      value: '2',
    },
    {
      name: t('common.coming_soon'),
      value: '1',
    },
    {
      name: t('common.soldOut'),
      value: SELL_STATUS.SOLD_OUT,
    },
  ];

  const optionStatusCardano = [
    {
      name: t('discover.status_all'),
      value: '0',
    },
    {
      name: t('discover.status_on_sale'),
      value: '2',
    },
    {
      name: t('common.coming_soon'),
      value: '1',
    },
  ];

  const optionSaleMethod = [
    {
      name: t('common.text_all'),
      value: OPTIONS_SALE_METHODS.ALL,
    },
    {
      name: t('discover.primarySale'),
      value: OPTIONS_SALE_METHODS.PRIMARY_SALE,
    },
    {
      name: t('discover.secondarySale'),
      value: OPTIONS_SALE_METHODS.SECONDARY_SALE,
    },
  ];
  const optionsSellingMethod = [
    {
      name: t('common.text_all'),
      value: OPTIONS_SELLING_METHOD.ALL,
    },
    {
      name: t('nft_detail.text_instant_sale'),
      value: OPTIONS_SELLING_METHOD.INSTANT_SALE,
    },
    // {
    //   name: t('bid.timedAuction'),
    //   value: OPTIONS_SELLING_METHOD.TIMED_AUCTION,
    // },
  ];

  const listCategories = useAppSelector((state) => state.DiscoverSlice.listCategories);
  const filterData = useAppSelector((state) => state.DiscoverSlice.filterData);
  const searchTotal = useAppSelector((state) => state.DiscoverSlice.searchTotal);
  const status = useAppSelector((state) => state.LayoutSlice?.status);
  const categoryId = useAppSelector((state) => state.DiscoverSlice?.categoryId);
  const currentSearchParam = useAppSelector((state) => state.DiscoverSlice?.currentSearchParam);
  const storeInfo = useAppSelector(selectStoreInfo);
  const previousPathName = useAppSelector(selectPreviousPathName);
  const positionScroll = useAppSelector(selectPositionScrollTop);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const haveFilterMetadata = useAppSelector(selectHaveFilterMetadata);

  const sortItem = (value: any) => {
    searchParam.sortType = 1;
    if (value.includes('-')) {
      searchParam.sortType = -1;
    }
    searchParam.sortField = value.replace(/-/g, '');
    searchPaging.limit = LOADMORE_LIMIT;
    searchPaging.offset = 0;
    const { categoriesId, ...objSearch } = searchParam;
    const params: any = { ...objSearch, ...searchPaging, status: searchParam.status || '0' };
    if (categoriesId) params.categoriesId = categoriesId;
    dispatch(filterStart({ params }));
  };

  const onSearch = (values: any) => {
    searchParam.fromPrice = values.fromPrice;
    searchParam.toPrice = values.toPrice;
    searchParam.status = values.status;
    searchParam.saleMethod = values.saleMethod;
    searchParam.sellingMethod = values.sellingMethod;
    searchPaging.limit = LOADMORE_LIMIT;
    searchPaging.offset = 0;
    if (!isEmpty(values.collection)) {
      searchParam.collection = values.collection;
    } else {
      searchParam.collection = [];
    }
    if (values.status === '1') {
      searchParam.fromPrice = '';
      searchParam.toPrice = '';
    }
    const { categoriesId, ...objSearch } = searchParam;
    const params: any = { ...objSearch, ...searchPaging, status: searchParam.status || '0' };

    if (categoriesId) params.categoriesId = categoriesId;
    if (!isEmpty(values.listMetadata)) {
      const listMetadataValues = Object.values(values.listMetadata);
      let allMetadataValue: any = [];
      listMetadataValues.forEach((item: any) => {
        allMetadataValue = allMetadataValue.concat(item.map((id: any) => getValFromId(id)));
      });
      if (!isEmpty(allMetadataValue)) {
        searchParam.listMetadata = JSON.stringify(allMetadataValue);
        params.listMetadata = JSON.stringify(allMetadataValue);
      } else {
        delete searchParam.listMetadata;
        delete params.listMetadata;
      }
    } else {
      delete searchParam.listMetadata;
      delete params.listMetadata;
    }

    dispatch(filterStart({ params }));
    setFormValue(values);
  };

  const onClearData = () => {
    searchParam.fromPrice = '';
    searchParam.toPrice = '';
    searchParam.status = null;
    searchParam.saleMethod = null;
    searchParam.sellingMethod = null;
    searchParam.collection = null;
    searchParam.listMetadata = null;

    searchPaging.limit = LOADMORE_LIMIT;
    searchPaging.offset = 0;

    const { categoriesId, ...search } = searchParam;
    const params: any = { ...searchPaging, ...search, status: '0' };
    if (categoriesId) params.categoriesId = categoriesId;
    dispatch(filterStart({ params }));
    formikRef.current.handleReset();
    setFormValue({});
  };

  const loadMore = () => {
    if (listSearchData.length >= searchPaging.limit && searchTotal > listSearchData.length) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        searchPaging.offset = searchPaging.offset + searchPaging.limit;
        const { categoriesId, ...objSearch } = searchParam;
        const params: any = { ...objSearch, ...searchPaging, status: searchParam.status || '0' };
        if (categoriesId) params.categoriesId = categoriesId;
        dispatch(filterStart({ params, pathname: previousPathName, loadmore: true }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  useEffect(() => {
    let count = 0;

    if (formValue) {
      const { fromPrice, toPrice, status, saleMethod, sellingMethod, listMetadata, collection } = formValue || {};
      const filterData = [fromPrice, toPrice, status];

      filterData.map((value) => {
        if (!!value) count += 1;
      });
      if (!isNil(saleMethod)) {
        count += 1;
      }
      if (!isNil(sellingMethod)) {
        count += 1;
      }
      if (!isEmpty(collection)) {
        count += 1;
      }
      if (!isEmpty(listMetadata)) {
        const listMetadataCount = Object.values(listMetadata).filter((item: any) => item.length > 0);
        count += listMetadataCount.length;
      }

      setFilterCount(count);
    }
  }, [formValue]);

  const activeCategory = (index: number) => {
    const newArray: any = [...categories];
    if (newArray[0].active && index !== 0) newArray[0].active = false;
    if (!newArray[0].active || index === 0) {
      newArray[index].active = !newArray[index].active;
    }

    newArray.forEach((item: any, indexItem: number) => {
      if (indexItem !== index) item.active = false;
    });

    if (!newArray.some((item: any) => item.active)) {
      newArray[0].active = true;
    }

    const listId = newArray.filter((item: any) => item.active).map((item: any) => item._id);
    searchPaging.offset = 0;
    searchPaging.limit = LOADMORE_LIMIT;
    const filterParams: any = {
      ...searchPaging,
      ...searchParam,
      status: searchParam.status || '0',
      saleMethod: searchParam.saleMethod,
    };
    if (listId.join(',')) {
      filterParams.categoriesId = listId.join(',');
      searchParam.categoriesId = listId.join(',');
    } else {
      delete filterParams.categoriesId;
      searchParam.categoriesId = '';
    }
    setCategories(newArray);
    dispatch(filterStart({ params: filterParams }));
  };

  const getSortValue = (): any => {
    let value = '';
    const { sortField, sortType } = searchParam;
    value = sortField;
    if (sortType === -1) {
      value = `-${sortField}`;
    }
    return value || null;
  };

  useEffect(() => {
    if (previousPathName.includes(WEB_URL.NFT)) {
      for (const [key, value] of Object.entries(currentSearchParam)) {
        if (value) {
          if (key === 'offset') {
            searchPaging.offset = value;
          } else {
            searchParam[key] = value;
          }
        }
      }
    }
  }, [currentSearchParam, previousPathName]);

  useEffect(() => {
    dispatch(categoryStart());
    return () => {
      dispatch(getStatusDiscover(null));
      dispatch(categorySuccess({ records: [] }));
      setCategories([]);
      dispatch(getCategoryId(''));
    };
  }, []);

  useEffect(() => {
    let newParam: any = {};
    const statusFromParamValue = searchParam?.status === '0' || !searchParam?.status ? null : searchParam?.status;
    formikRef.current?.setFieldValue('status', (status && status !== '0') || statusFromParamValue);
    if (previousPathName.includes(WEB_URL.NFT)) {
      const { categoriesId, listMetadata, collection, ...objSearch } = searchParam;
      let listMetadataFilter;
      const listMetadataObj: any = {};
      let listCollectionFilter;
      try {
        listMetadataFilter = JSON.parse(listMetadata || '{}');
        if (!isEmpty(listMetadataFilter)) {
          listMetadataFilter.forEach((metadataFilterItem: any) => {
            const { value, display_type, trait_type } = metadataFilterItem;
            const currentKey = `${trait_type || ''}-${metadataFilterItem.display_type || ''}`;
            const currentVal = getIdFromVal(trait_type, display_type, value);
            if (listMetadataObj[currentKey]) {
              listMetadataObj[currentKey].push(currentVal);
            } else {
              listMetadataObj[currentKey] = [currentVal];
            }
          });
        }
        listCollectionFilter = JSON.parse(collection || '{}');
      } catch (e: any) {}
      const newFormValue = {
        ...objSearch,
        ...searchPaging,
        status: statusFromParamValue,
        listMetadata: listMetadataObj,
        collection: listCollectionFilter,
      };
      if (categoriesId) {
        newParam.categoriesId = categoriesId;
      }
      dispatch(getCategoryId(categoriesId));
      setFormValue(newFormValue);
      newParam = omit(newFormValue, ['listMetadata', 'collection']);
      if (!isEmpty(listMetadataFilter)) {
        newParam.listMetadata = JSON.stringify(listMetadataFilter);
        formikRef.current?.setFieldValue('listMetadata', listMetadataObj);
      }
      if (!isEmpty(listCollectionFilter)) {
        newParam.collection = JSON.stringify(listCollectionFilter);
        formikRef.current?.setFieldValue('collection', listCollectionFilter);
      }
    } else {
      newParam = {
        // sortField: '',
        // sortType: 1,
        status: status || '0',
        ...searchPaging,
      };
      if (categoryId) {
        newParam.categoriesId = categoryId;
        searchParam.categoriesId = categoryId;
      }
    }
    clearTimeout(pendingTimout.current);
    pendingTimout.current = setTimeout(() => {
      dispatch(filterStart({ params: newParam, pathname: previousPathName }));
    });
  }, [status, categoryId, previousPathName]);

  useEffect(() => {
    if (!hasMore) {
      setListSearchData(filterData);
      setHasMore(true);
      return;
    }
    setListSearchData(filterData);
  }, [filterData]);

  useEffect(() => {
    if (previousPathName.includes(WEB_URL.NFT) && listSearchData.length) {
      if (!hasScroll) {
        scroll.scrollTo(positionScroll);
        searchPaging.offset =
          listSearchData.length > searchPaging.limit ? listSearchData.length - searchPaging.limit : 0;
        setHasScroll(true);
      }
    }
  }, [positionScroll, previousPathName, listSearchData, hasScroll]);

  useEffect(() => {
    let indexCate: any;
    const newCategories: any = [{ name: t('discover.allItem'), active: !categoryId, _id: '' }, ...listCategories];
    if (categoryId && newCategories.length > 1) {
      indexCate = newCategories.findIndex((item: any) => item._id === categoryId);
    }
    const newArray = newCategories.map((item: any, index: number) => ({ active: index === indexCate, ...item }));
    setCategories(newArray);
  }, [t, listCategories, categoryId]);

  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.DISCOVER}>
      <div className="discover">
        <div className="container">
          <Title level={1}>{t('discover.title')}</Title>
          <div className="swiper__wrapper">
            <Swiper
              spaceBetween={8}
              breakpoints={breakpoints}
              pagination={{ clickable: true }}
              scrollbar={{ draggable: true }}
              navigation={{
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
              }}
              freeMode={true}
              observer={true}
              observeParents={true}
            >
              {categories.map(({ name, active, iconUrl }: any, index: number) => (
                <SwiperSlide key={index}>
                  <div
                    className={cx('discover__tag', {
                      active,
                    })}
                    onClick={() => {
                      if (!active) {
                        activeCategory(index);
                      }
                    }}
                  >
                    {iconUrl && <img src={getLinkImgUrl(iconUrl)} alt={name} />}
                    <EllipsisText text={name} alwaysShowTooltip />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="discover__btn">
              <div className="swiper-button-prev" />
              <div className="swiper-button-next" />
            </div>
          </div>
          {haveFilterMetadata ? (
            <DiscoverWithMetadata
              sortItem={sortItem}
              getSortValue={getSortValue}
              sortOptions={sortOptions}
              filterCount={filterCount}
              setActiveKey={setActiveKey}
              activeKey={activeKey}
              searchParam={searchParam}
              onSearch={onSearch}
              formikRef={formikRef}
              isCardanoChain={isCardanoChain}
              optionStatusCardano={optionStatusCardano}
              optionStatus={optionStatus}
              optionsSellingMethod={optionsSellingMethod}
              optionSaleMethod={optionSaleMethod}
              loadMore={loadMore}
              hasMore={hasMore}
              listSearchData={listSearchData}
              onClearData={onClearData}
            />
          ) : (
            <DiscoverWithoutMetadata
              sortItem={sortItem}
              getSortValue={getSortValue}
              sortOptions={sortOptions}
              filterCount={filterCount}
              setActiveKey={setActiveKey}
              activeKey={activeKey}
              searchParam={searchParam}
              onSearch={onSearch}
              formikRef={formikRef}
              isCardanoChain={isCardanoChain}
              optionStatusCardano={optionStatusCardano}
              optionStatus={optionStatus}
              optionsSellingMethod={optionsSellingMethod}
              optionSaleMethod={optionSaleMethod}
              loadMore={loadMore}
              hasMore={hasMore}
              listSearchData={listSearchData}
              onClearData={onClearData}
            />
          )}
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);

export default withTranslation('common')(Discover);
