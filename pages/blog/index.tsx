import { HIGHLIGHT_BLOG_STATUS } from '@common//constant';
import { FEATURE_KEY } from '@common//constant/subcriptionPlan';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useCheckFeatureWithPlan } from '@common//customHook/useSubcriptionPlan';
import BlogSearchBar from '@components//Base/Searchbar/BlogSearch';
import BlogHighlight from '@components//pages/blog/BlogHighlight';
import ListBlog from '@components//pages/blog/ListBlog';
import { Col, Row, Typography } from 'antd';
import cx from 'classnames';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import withServerSideProps from 'hoc/serverSideProps';
import { isEmpty } from 'lodash';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import icon_next from 'public/svg/icon_next.svg';
import icon_prev from 'public/svg/icon_prev.svg';
import SearchIcon from 'public/svg/search_icon.svg';
import { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroller';
import { selectListBlog, selectListBlogCategory, selectTotalBlog } from 'redux/blog/selector';
import {
  getBlogCategoryStart,
  getBlogCategorySuccess,
  getBlogHighlightStart,
  getBlogHighlightSuccess,
  getListBlogStart,
  getListBlogSuccess,
} from 'redux/blog/slice';
import { selectStoreName } from 'redux/config/selector';
import { selectStoreInfo } from 'redux/preference/selector';
import SwiperCore, { A11y, Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { PARAMS_GET_ALL } from '../../common/constant';

SwiperCore.use([Navigation, A11y]);

const { Title } = Typography;

export const breakpoints = {
  0: {
    slidesPerView: 2,
  },
  768: {
    slidesPerView: 5,
  },
  1367: {
    slidesPerView: 6,
  },
};

export const blogSearchPaging = {
  limit: 12,
  offset: 0,
};

function Blog() {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const [hasMore, setHasMore] = useState(true);
  const router = useRouter();
  const {
    query: { category: queryCategoryId, search },
    locale,
  } = router;
  const isSearch = search !== undefined;
  const [selectedCategoryId, setSelectedCategory] = useState();

  const timeout = useRef<any>(null);

  const listCategories = useAppSelector(selectListBlogCategory);
  const total = useAppSelector(selectTotalBlog);
  const resultText = total > 1 ? 'search.title_result' : 'search.singularResult';
  const listBlog = useAppSelector(selectListBlog);
  const storeInfo = useAppSelector(selectStoreInfo);
  const storeName = useAppSelector(selectStoreName);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [limit, setLimit] = useState(blogSearchPaging.limit);

  const loadMore = () => {
    if (limit < total) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        setLimit(limit + blogSearchPaging.limit);
        const params = isSearch ? { title: search } : { categoryId: selectedCategoryId };
        dispatch(getListBlogStart({ limit: limit + blogSearchPaging.limit, ...params }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };
  useEffect(() => {
    if (!hasMore) {
      setHasMore(true);
    }
  }, [listBlog]);

  const changeCategory = (id: any) => {
    setSelectedCategory(id);
    router.push(
      {
        pathname: handleDynamicUrl(storeInfo?.domain, WEB_URL.BLOG),
        query: {
          category: id,
        },
      },
      undefined,
      { locale },
    );
  };

  useEffect(() => {
    const categoryId = queryCategoryId || listCategories[0]?._id;
    setSelectedCategory(categoryId);
  }, [listCategories]);

  useEffect(() => {
    dispatch(getBlogHighlightStart({ highlight: HIGHLIGHT_BLOG_STATUS.SHOW, categoryId: selectedCategoryId }));
  }, [selectedCategoryId]);

  useEffect(() => {
    const params = isSearch ? { title: search } : { categoryId: selectedCategoryId };
    selectedCategoryId && dispatch(getListBlogStart({ ...blogSearchPaging, ...params }));
  }, [selectedCategoryId, search]);

  const handleShowSearchInput = () => {
    setShowSearchInput(true);
  };
  useEffect(() => {
    isSearch && setShowSearchInput(true);
  }, []);
  useEffect(() => {
    if (isEmpty(router.query)) {
      setShowSearchInput(false);
      setSelectedCategory(listCategories[0]?._id);
    }
  }, [router.query]);

  useEffect(() => {
    dispatch(getBlogCategoryStart(PARAMS_GET_ALL));
    return () => {
      dispatch(getBlogCategorySuccess({ records: [] }));
      dispatch(getBlogHighlightSuccess({ records: [] }));
      dispatch(getListBlogSuccess({ records: [] }));
    };
  }, []);

  const { enableFeature } = useCheckFeatureWithPlan({ featureKey: FEATURE_KEY.BLOG, checkBoolean: true });
  useEffect(() => {
    if (enableFeature === false) {
      router.replace(handleDynamicUrl(storeInfo?.domain, WEB_URL.PAGE404));
    }
  }, [enableFeature]);

  return (
    <Layout {...storeInfo} canonicalPath={handleDynamicUrl(storeInfo?.domain, WEB_URL.BLOG)}>
      <div className={cx('blog', { search: isSearch })}>
        <div className="container">
          <Swiper
            spaceBetween={15}
            breakpoints={breakpoints}
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            freeMode={true}
            className="blog__swiper"
          >
            <Row className="discover__wrap" gutter={[34, 8]}>
              <Col xs={24} sm={12} xl={16}>
                {isSearch ? (
                  <Title>{t('blog.searchBlog')}</Title>
                ) : (
                  <Title>
                    {storeName}&nbsp;{t('blog.blog')}
                  </Title>
                )}
              </Col>
              <Col xs={24} sm={12} xl={8} className="blog__search">
                {showSearchInput ? (
                  <BlogSearchBar placeholder={t('blog.searchBlog')} />
                ) : (
                  <img className="blog__search__icon" src={SearchIcon} alt="" onClick={handleShowSearchInput} />
                )}
              </Col>
              {!isSearch && (
                <div className="blog-list__swiper">
                  <div className="swiper-button-prev">
                    <img src={icon_prev} />
                  </div>
                  <div className="swiper-button-next">
                    <img src={icon_next} />
                  </div>
                </div>
              )}
            </Row>
            {isSearch && <span className="sub">{t(resultText, { results: total })}</span>}
            {listCategories.map((item: any, index: number) => (
              <SwiperSlide key={index}>
                <div
                  className={cx('blog__tag', {
                    active: item._id === selectedCategoryId,
                  })}
                  onClick={() => changeCategory(item._id)}
                >
                  <span>{item?.title}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {!isSearch && <BlogHighlight />}
          <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} threshold={50}>
            <ListBlog />
          </InfiniteScroll>
        </div>
      </div>
    </Layout>
  );
}

export default withTranslation('common')(Blog);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
