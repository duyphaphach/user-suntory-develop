import { END } from 'redux-saga';
import { useRouter } from 'next/router';
import nookies from 'nookies';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FC, useEffect, useState, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import InfiniteScroll from 'react-infinite-scroller';
import copy from 'copy-to-clipboard';
import cx from 'classnames';
import { Divider } from 'antd';

import { wrapper } from 'redux/configStore';
import { LOADMORE_LIMIT, NOT_FOUND, PUBLISH_PASSWORD, THEME } from '@common//constant';
import ListItem from 'components/ListItem';
import { useAppSelector, useAppDispatch, getHostStore } from '@common//customHook/store';
import Layout from '@components//Layout';
import {
  stripHtml,
  handleRedirectServerSide,
  formatNetwordAddress,
  handleGetPropsServerSide,
  getBannerByTheme,
} from 'utils';
import { getStoreInfoStart } from 'redux/preference/slice';
import { getCollectionDetailStart, getCurrentDataCollection } from 'redux/collection/slice';
import { selectCollectionDetail, selectCurrentSearchParam, selectCurrentListNft } from 'redux/collection/selector';
import { selectStoreInfo } from 'redux/preference/selector';
import { getListNftOfCollectionAPI } from 'services/collection';
import DescMoreDetails from '@components//DescMoreDetails';
import { selectPreviousPathName, selectPositionScrollTop } from 'redux/layout/selector';
import { animateScroll } from 'react-scroll';
import { getStatusNftDetail } from 'redux/layout/slice';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import CollectionSummary from '@components//pages/collection/CollectionSummary';
import { selectThemeType } from 'redux/config/selector';
import DOMPurify from 'isomorphic-dompurify';

const scroll = animateScroll;

const searchPaging: any = {
  limit: LOADMORE_LIMIT,
  offset: 0,
};

const CollectionDetail: FC<any> = ({ id }) => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const [listNft, setListNft] = useState<any>([]);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);
  const [isCopiedAddress, setIsCopiedAddress] = useState(false);
  const [hasScroll, setHasScroll] = useState(false);

  const timeout = useRef<any>(null);
  const pendingTimout = useRef<any>(null);

  const router = useRouter();

  const collectionData = useAppSelector(selectCollectionDetail(id));
  const { name: storeName, faviconImageUrl } = useAppSelector(selectStoreInfo);
  const storeInfo = useAppSelector(selectStoreInfo);
  const currentSearchParam = useAppSelector(selectCurrentSearchParam);
  const currentListNft = useAppSelector(selectCurrentListNft);
  const previousPathName = useAppSelector(selectPreviousPathName);
  const positionScroll = useAppSelector(selectPositionScrollTop);
  const themeType = useAppSelector(selectThemeType);

  const { bannerUrl, logoUrl, name, contractAddress, description, _id: collectionId } = collectionData || {};

  const fetchMoreData = async ({
    params,
    pathname,
    loadmore,
  }: {
    params: any;
    pathname?: string;
    loadmore?: boolean;
  }) => {
    const { offset, limit } = params;
    try {
      const response = await getListNftOfCollectionAPI({
        offset,
        limit,
        collectionId,
      });
      if (response?.meta?.code === 0) {
        const values = { ...response.data };
        const { records, total: totalRecord } = values;
        if (pathname?.includes('/nft') && currentListNft.length) {
          values.records = currentListNft;
        }
        if (loadmore) {
          values.records = [...currentListNft, ...records];
        }
        setListNft(values.records);
        setTotal(totalRecord);
        dispatch(getCurrentDataCollection({ params, data: values.records }));
        setHasMore(true);
      }
    } catch (e) {}
  };

  const loadMore = () => {
    if (listNft.length >= searchPaging.limit && total > listNft.length) {
      setHasMore(false);
      clearTimeout(timeout.current);
      timeout.current = setTimeout(() => {
        fetchMoreData({
          params: { offset: listNft.length, limit: searchPaging.limit },
          pathname: previousPathName,
          loadmore: true,
        });
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  const onCopyAddress = () => {
    setIsCopiedAddress(true);
    copy(contractAddress);
    setTimeout(() => {
      setIsCopiedAddress(false);
    }, 2000);
  };

  useEffect(() => {
    if (previousPathName.includes('/nft')) {
      for (const [key, value] of Object.entries(currentSearchParam)) {
        if (value) {
          searchPaging[key] = value;
        }
      }
    }
  }, [currentSearchParam, previousPathName]);

  useEffect(() => {
    if (collectionId && !listNft.length) {
      clearTimeout(pendingTimout.current);
      pendingTimout.current = setTimeout(() => {
        if (!previousPathName.includes('/nft')) {
          searchPaging.offset = 0;
          searchPaging.limit = LOADMORE_LIMIT;
        }
        fetchMoreData({
          params: { offset: searchPaging.offset, limit: searchPaging.limit },
          pathname: previousPathName,
        });
      });
    }

    return () => {
      clearTimeout(pendingTimout.current);
      clearTimeout(timeout.current);
    };
  }, [collectionId, previousPathName, JSON.stringify(listNft)]);

  useEffect(() => {
    if (previousPathName.includes('/nft') && listNft.length) {
      if (!hasScroll) {
        scroll.scrollTo(positionScroll);
        searchPaging.offset = listNft.length > searchPaging.limit ? listNft.length - searchPaging.limit : 0;
        setHasScroll(true);
      }
    }
  }, [positionScroll, previousPathName, listNft, hasScroll]);

  useEffect(() => {
    if (collectionData === NOT_FOUND) {
      router.replace(handleDynamicUrl(storeInfo?.domain, WEB_URL.PAGE404));
    }
  }, [collectionData]);

  useEffect((): any => {
    dispatch(getStatusNftDetail(true));
    return () => dispatch(getStatusNftDetail(false));
  }, []);

  return (
    <Layout
      name={storeName}
      title={collectionData?.seoTitle || `${collectionData?.name} | ${storeName}` || ''}
      metaDescription={collectionData?.seoDescription || stripHtml(collectionData?.description) || ''}
      socialImageUrl={bannerUrl}
      faviconImageUrl={faviconImageUrl}
      canonicalPath={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.COLLECTION}/${id}`)}
    >
      <div className="collection-detail">
        <div className="container">
          <div className="collection-detail__header">
            <img className="collection-detail__header__banner" src={getBannerByTheme(bannerUrl, themeType)} />
            <img className="collection-detail__header__logo" src={logoUrl} />
            <div className="collection-detail__header__name">{name}</div>
            <div
              className={cx('collection-detail__header__address', {
                'collection-detail__header__address--copied': isCopiedAddress,
              })}
              onClick={onCopyAddress}
            >
              {isCopiedAddress ? t('common.copied') : formatNetwordAddress(contractAddress)}
            </div>

            <DescMoreDetails
              text={DOMPurify.sanitize(description || '')}
              maxCharacter={250}
              descClassName="collection-detail__header__description"
              viewMoreText="common.read_more"
              moreDetailClassName="collection-detail__header__description read-more"
              isLoadMoreItem
            />
          </div>
          <Divider />
          <CollectionSummary data={collectionData} />

          <div className="collection-detail__list-nft">
            <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore}>
              <ListItem list={listNft} titleNodata={t('discover.nodata')} hasMore={hasMore} />
            </InfiniteScroll>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx: any) => {
  const { locale = '', params, req, query } = ctx;
  const { role, password } = query || {};
  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const cookieTheme = nookies.get(ctx)[THEME];
  
  const host = getHostStore(req);
  console.log('🚀 ~ getServerSideProps ~ host collection detail:', host);
  store.dispatch(getCollectionDetailStart({ urlCode: params?.id, host }));
  store.dispatch(
    getStoreInfoStart({
      query: {
        role: role || '',
        password: password || publishPassword,
      },
      host,
    }),
  );
  // end the saga
  store.dispatch(END);
  await store.sagaTask.toPromise();

  const redirect = await handleRedirectServerSide(store, ctx);
  const props = await handleGetPropsServerSide(store, cookieTheme);

  return {
    props: {
      ...props,
      ...params,
      ...(await serverSideTranslations(locale, ['common'])),
    },
    ...redirect,
  };
});

export default CollectionDetail;
