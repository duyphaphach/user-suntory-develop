import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { withTranslation, useTranslation } from 'next-i18next';
import { Select, Spin, Tabs } from 'antd';
import Layout from 'components/Layout';
import ListItem, { ListItemType } from 'components/ListItem';
import cx from 'classnames';
import { useAppSelector, useAppDispatch } from 'common/customHook/store';
import {
  resetSearchData,
  searchCollectionStart,
  searchBoxEventStart,
  searchStart,
  searchAirdropEventStart,
  searchBurnRedeemEventStart,
} from 'redux/search/slice';
import { GetServerSideProps } from 'next';
import { LOADMORE_LIMIT, SELL_STATUS } from '@common//constant';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';
import ListItemCollection from '@components//ListItem/ListItemCollection';
import InfiniteScroll from 'react-infinite-scroller';
import withServerSideProps from 'hoc/serverSideProps';
import ArrowDown from 'public/svg/arrowDown';
import MysteryBoxCard from '@components//pages/mystery-box/MysteryBoxCard';
import LoadingIcon from '@components//LoadingIcon';
import { PARAMS_GET_BOX } from '@common//constant/box';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import { checkHasData } from 'utils';
import { isEmpty } from 'lodash';
import NoData from '@components//NoData';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';

const { Option } = Select;

export const SEARCH_TAB_KEY = {
  NFT: '1',
  MYSTERY_BOX: '2',
  COLLECTION: '3',
  AIRDROP: '4',
  BURN_REDEEM: '5',
};

const AIRDROP_FILTER_OPTIONS = [
  { value: AIRDROP_EVENT_STATUS.ALL, title: 'common.text_all' },
  { value: AIRDROP_EVENT_STATUS.COMING_SOON, title: 'box.comingSoon' },
  { value: AIRDROP_EVENT_STATUS.LIVE, title: 'box.live' },
  { value: AIRDROP_EVENT_STATUS.ENDED, title: 'box.end' },
];

const NFT_STATUS_OPTIONS = [
  { value: SELL_STATUS.ALL, title: 'common.text_all' },
  { value: SELL_STATUS.NOT_FOR_SALE, title: 'common.notForSale' },
  { value: SELL_STATUS.ON_SALE, title: 'search.on_sale' },
  { value: SELL_STATUS.SOLD_OUT, title: 'common.soldOut' },
];

const NFT_STATUS_OPTIONS_CARDANO = [
  { value: SELL_STATUS.ALL, title: 'common.text_all' },
  { value: SELL_STATUS.NOT_FOR_SALE, title: 'common.notForSale' },
  { value: SELL_STATUS.ON_SALE, title: 'search.on_sale' },
];

const BOX_FILTER_OPTIONS = [
  { value: AUCTION_EVENT_STATUS.ALL, title: 'common.text_all' },
  { value: AUCTION_EVENT_STATUS.LIVE, title: 'box.live' },
  { value: AUCTION_EVENT_STATUS.COMING_SOON, title: 'box.comingSoon' },
  { value: AUCTION_EVENT_STATUS.ENDED, title: 'box.end' },
];

const BURN_REDEEM_FILTER_OPTIONS = [
  { value: BURN_REDEEM_STATUS.ALL, title: 'common.text_all' },
  { value: BURN_REDEEM_STATUS.COMING_SOON, title: 'box.comingSoon' },
  { value: BURN_REDEEM_STATUS.LIVE, title: 'box.live' },
  { value: BURN_REDEEM_STATUS.ENDED, title: 'box.end' },
];

const FILTER_OPTION = (isCardanoChain?: boolean) => ({
  [SEARCH_TAB_KEY.NFT]: isCardanoChain ? NFT_STATUS_OPTIONS_CARDANO : NFT_STATUS_OPTIONS,
  [SEARCH_TAB_KEY.MYSTERY_BOX]: BOX_FILTER_OPTIONS,
  [SEARCH_TAB_KEY.AIRDROP]: AIRDROP_FILTER_OPTIONS,
  [SEARCH_TAB_KEY.BURN_REDEEM]: BURN_REDEEM_FILTER_OPTIONS,
});

const { TabPane } = Tabs;

function Search() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { locale, query } = router;
  const value: any = query.value || '';
  const tab: any = query.tab || SEARCH_TAB_KEY.NFT;
  const status: any = query.status;
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const timeout = useRef<any>(null);
  const pendingTimout = useRef<any>(null);
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const listSearchData = useAppSelector((state) => state.SearchSlice.searchData);
  const searchTotal = useAppSelector((state) => state.SearchSlice.searchTotal);
  const storeInfo = useAppSelector(selectStoreInfo);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const changeTabOrStatus = ({ valueTab, valueStatus }: { valueTab?: any; valueStatus?: any }) => {
    dispatch(resetSearchData());
    setOffset(0);
    const newQuery: any = {
      tab: valueTab || tab,
      value,
    };

    if (valueStatus !== undefined) {
      newQuery.status = valueStatus;
    }

    router.push(
      {
        pathname: handleDynamicUrl(storeInfo?.domain, WEB_URL.SEARCH),
        query: newQuery,
      },
      undefined,
      { locale },
    );
  };

  const loadMore = () => {
    if (offset + LOADMORE_LIMIT < searchTotal) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const newOffset = offset + LOADMORE_LIMIT;
        setOffset(newOffset);
        const paramsSearch = {
          limit: LOADMORE_LIMIT,
          offset: newOffset,
          status,
          name: value.trim(),
        };
        dispatch(searchStart({ params: paramsSearch, loadmore: true }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  const loadMoreMysteryBox = () => {
    if (offset + PARAMS_GET_BOX.limit < searchTotal) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const newOffset = offset + PARAMS_GET_BOX.limit;
        setOffset(newOffset);
        const paramsSearch = {
          limit: PARAMS_GET_BOX.limit,
          offset: newOffset,
          status,
          name: value.trim(),
        };
        dispatch(searchBoxEventStart({ params: paramsSearch, loadmore: true }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  const loadMoreCollection = () => {
    if (offset + LOADMORE_LIMIT < searchTotal) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const newOffset = offset + LOADMORE_LIMIT;
        setOffset(newOffset);
        dispatch(
          searchCollectionStart({
            params: {
              offset: newOffset,
              limit: LOADMORE_LIMIT,
              keyword: value.trim(),
              status: SEARCH_TAB_KEY.COLLECTION,
            },
            loadmore: true,
          }),
        );
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  const loadMoreAirdrop = () => {
    if (offset + LOADMORE_LIMIT < searchTotal) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const newOffset = offset + LOADMORE_LIMIT;
        setOffset(newOffset);
        const paramsSearch = {
          limit: LOADMORE_LIMIT,
          offset: newOffset,
          status,
          keyword: value.trim(),
        };
        dispatch(searchAirdropEventStart({ params: paramsSearch, loadmore: true }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  const loadMoreBurnRedeem = () => {
    if (offset + LOADMORE_LIMIT < searchTotal) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const newOffset = offset + LOADMORE_LIMIT;
        setOffset(newOffset);
        const paramsSearch = {
          limit: LOADMORE_LIMIT,
          offset: newOffset,
          status,
          keyword: value.trim(),
        };
        dispatch(searchAirdropEventStart({ params: paramsSearch, loadmore: true }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  useEffect(() => {
    let newParam: any;
    switch (tab) {
      case SEARCH_TAB_KEY.NFT:
        clearTimeout(pendingTimout.current);
        pendingTimout.current = setTimeout(() => {
          newParam = {
            limit: LOADMORE_LIMIT,
            offset,
            name: value.trim(),
            status,
          };
          dispatch(searchStart({ params: newParam }));
        });
        break;
      case SEARCH_TAB_KEY.MYSTERY_BOX:
        clearTimeout(pendingTimout.current);
        pendingTimout.current = setTimeout(() => {
          newParam = {
            limit: PARAMS_GET_BOX.limit,
            offset,
            name: value.trim(),
            status,
          };
          dispatch(searchBoxEventStart({ params: newParam }));
        });
        break;
      case SEARCH_TAB_KEY.COLLECTION:
        clearTimeout(pendingTimout.current);
        pendingTimout.current = setTimeout(() => {
          newParam = { limit: LOADMORE_LIMIT, offset, keyword: value.trim(), status: SEARCH_TAB_KEY.COLLECTION };
          dispatch(searchCollectionStart({ params: newParam }));
        });
        break;
      case SEARCH_TAB_KEY.AIRDROP:
        clearTimeout(pendingTimout.current);
        pendingTimout.current = setTimeout(() => {
          newParam = {
            limit: LOADMORE_LIMIT,
            offset,
            keyword: value.trim(),
            status,
          };
          dispatch(searchAirdropEventStart({ params: newParam }));
        });
        break;
      case SEARCH_TAB_KEY.BURN_REDEEM:
        clearTimeout(pendingTimout.current);
        pendingTimout.current = setTimeout(() => {
          newParam = {
            limit: LOADMORE_LIMIT,
            offset,
            keyword: value.trim(),
            status,
          };
          dispatch(searchBurnRedeemEventStart({ params: newParam }));
        });
        break;
    }
  }, [value, tab, status]);

  useEffect(() => {
    return () => {
      setOffset(0);
    };
  }, []);

  useEffect(() => {
    if (!hasMore) {
      setHasMore(true);
    }
  }, [JSON.stringify(listSearchData)]);

  const renderNftTab = ({
    tabKey,
    tabTittle,
    loadMore,
    handleChangeStatus,
    renderList,
  }: {
    tabKey: string;
    tabTittle: string;
    loadMore: any;
    handleChangeStatus: any;
    renderList: any;
  }) => {
    return (
      <TabPane tab={tabTittle} key={tabKey} disabled={tab === tabKey}>
        {tab !== SEARCH_TAB_KEY.COLLECTION && (
          <Select
            placeholder={t('nft_detail.placeholder_select_status')}
            className={cx('search__nft-status-select select-common', { 'game-theme__select': isGameTheme })}
            onChange={handleChangeStatus}
            suffixIcon={<ArrowDown />}
            getPopupContainer={(trigger: any) => trigger.parentElement}
            value={checkHasData(status) ? Number(status) : undefined}
          >
            {FILTER_OPTION(isCardanoChain)[tab]?.map(({ title, value }) => (
              <Option key={value} value={value}>
                {t(title)}
              </Option>
            ))}
          </Select>
        )}

        <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} threshold={50}>
          {renderList}
        </InfiniteScroll>
      </TabPane>
    );
  };

  const resultText = searchTotal > 1 ? 'search.title_result' : 'search.singularResult';
  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.SEARCH}>
      <div className="search">
        <div className="container">
          <p className="search__title">
            <span
              dangerouslySetInnerHTML={{
                __html: t('search.title', { name: value }),
              }}
              className="primary"
            />
            <span className="sub">{t(resultText, { results: searchTotal })}</span>
          </p>
          <Tabs
            activeKey={tab}
            onChange={(valueTab: any) => changeTabOrStatus({ valueTab })}
            className={cx('search__tab', { 'game-theme__search__tab': isGameTheme })}
          >
            {renderNftTab({
              tabKey: SEARCH_TAB_KEY.NFT,
              tabTittle: t('search.nfts'),
              loadMore: loadMore,
              handleChangeStatus: (valueStatus: any) => changeTabOrStatus({ valueStatus }),
              renderList: (
                <>
                  <ListItem list={listSearchData} titleNodata={t('search.nodata')} hasMore={hasMore} />
                </>
              ),
            })}
            <TabPane tab={t('search.collection')} key={SEARCH_TAB_KEY.COLLECTION}>
              <InfiniteScroll pageStart={0} loadMore={loadMoreCollection} hasMore={hasMore}>
                <ListItemCollection list={listSearchData} titleNodata={t('search.nodata')} hasMore={hasMore} />
              </InfiniteScroll>
            </TabPane>
            {/* {!isCardanoChain &&
              renderNftTab({
                tabKey: SEARCH_TAB_KEY.MYSTERY_BOX,
                tabTittle: t('box.boxEvents'),
                loadMore: loadMoreMysteryBox,
                handleChangeStatus: (valueStatus: any) => changeTabOrStatus({ valueStatus }),
                renderList: (
                  <div className="search__tab__mystery-box">
                    {!isEmpty(listSearchData) ? (
                      listSearchData.map((item: any) => <MysteryBoxCard key={item._id} data={item} />)
                    ) : (
                      <div className="list">
                        <NoData title={t('search.nodata')} />
                      </div>
                    )}
                    {!hasMore && <Spin size="large" indicator={<LoadingIcon />} />}
                  </div>
                ),
              })} */}
            {/* {!isCardanoChain &&
              renderNftTab({
                tabKey: SEARCH_TAB_KEY.AIRDROP,
                tabTittle: t('airdrop.airdropEvents'),
                loadMore: loadMoreAirdrop,
                handleChangeStatus: (valueStatus: any) => changeTabOrStatus({ valueStatus }),
                renderList: (
                  <div className="airdorp-list">
                    <ListItem
                      list={listSearchData}
                      titleNodata={t('search.nodata')}
                      hasMore={hasMore}
                      itemType={ListItemType.AIRDROP}
                    />
                  </div>
                ),
              })} */}
            {/* {renderNftTab({
              tabKey: SEARCH_TAB_KEY.BURN_REDEEM,
              tabTittle: t('redeem.burnRedeemEvent'),
              loadMore: loadMoreBurnRedeem,
              handleChangeStatus: (valueStatus: any) => changeTabOrStatus({ valueStatus }),
              renderList: (
                <div className="airdorp-list">
                  <ListItem
                    list={listSearchData}
                    titleNodata={t('search.nodata')}
                    hasMore={hasMore}
                    itemType={ListItemType.BURN_REDEEM}
                  />
                </div>
              ),
            })} */}
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}

export default withTranslation('common')(Search);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
