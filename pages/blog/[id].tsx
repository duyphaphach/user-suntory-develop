import { useEffect } from 'react';
import { isEmpty } from 'lodash';
import { withTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { Row, Col } from 'antd';
import { GetServerSideProps } from 'next';
import { END } from 'redux-saga';
import nookies from 'nookies';
import { useRouter } from 'next/router';

import { wrapper } from 'redux/configStore';
import { getHostStore, useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import { handleRedirectServerSide, stripHtml } from 'utils';
import { getStoreInfoStart } from 'redux/preference/slice';
import { selectStoreInfo } from 'redux/preference/selector';
import { PUBLISH_PASSWORD } from '@common//constant';
import { BlogExportDate } from '@components//pages/blog/BlogCardInfo';
import RelatedPost from '@components//pages/blog/RelatedPost';
import ListButtonShare from '../../components/pages/blog/ListButtonShare';
import { getBlogDetailStart } from 'redux/blog/slice';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { selectBlogDetail } from 'redux/blog/selector';
import { useCheckFeatureWithPlan } from '@common//customHook/useSubcriptionPlan';
import { FEATURE_KEY } from '@common//constant/subcriptionPlan';

function BlogDetail({ id }: { id: string }) {
  const router = useRouter();
  const { locale } = router;
  const blogDetail = useAppSelector(selectBlogDetail);
  const storeInfo = useAppSelector(selectStoreInfo);
  const {
    title,
    content,
    categoryId,
    featuredImage: src,
    pageTitle,
    description,
    categoryObj,
    seoDescription,
  } = blogDetail;
  const categoryName = categoryObj?.title || '';
  const handleClickCategory = () => {
    router.push(
      {
        pathname: handleDynamicUrl(storeInfo?.domain, WEB_URL.BLOG),
        query: {
          category: categoryId,
        },
      },
      undefined,
      { locale },
    );
  };
  const { enableFeature } = useCheckFeatureWithPlan({ featureKey: FEATURE_KEY.BLOG, checkBoolean: true });
  useEffect(() => {
    if (isEmpty(blogDetail) || enableFeature === false) {
      router.replace(handleDynamicUrl(storeInfo?.domain, WEB_URL.PAGE404));
    }
  }, [blogDetail, enableFeature]);
  return (
    <Layout
      {...storeInfo}
      title={pageTitle || title}
      metaDescription={seoDescription || stripHtml(description)}
      socialImageUrl={src}
      canonicalPath={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.BLOG}/${id}`)}
    >
      <div className="blog container">
        <div className="blog-detail">
          <div className="head-title">{title}</div>
          <Row justify="space-between" align="middle">
            <Col>
              <div className="blog-detail__category">{categoryName}</div>
              <BlogExportDate data={blogDetail} />
            </Col>
            <Col>
              <ListButtonShare />
            </Col>
          </Row>
          {src && <img className="blog-detail__featured-img" src={src} alt={title} />}
          <div className="blog-detail__content" dangerouslySetInnerHTML={{ __html: content || '' }} />
          <div onClick={handleClickCategory} className="blog-detail__category-explore">
            {categoryName}
          </div>
          <RelatedPost />
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps((store) => async (ctx: any) => {
  const { locale = '', params, req, query } = ctx;
  const { role, password } = query || {};
  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const host = getHostStore(req);
  console.log('🚀 ~ getServerSideProps ~ host blog detail:', host);
  store.dispatch(getBlogDetailStart({ urlCode: params?.id, host }));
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

  return {
    props: {
      ...params,
      ...(await serverSideTranslations(locale, ['common'])),
    },
    ...redirect,
  };
});

export default withTranslation('common')(BlogDetail);
