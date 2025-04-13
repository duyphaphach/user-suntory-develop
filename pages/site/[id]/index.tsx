import { FC, useEffect } from 'react';
import { withTranslation } from 'next-i18next';

import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { getPageStart } from 'redux/site/slice';
import { convertStoreKey } from 'utils';
import Layout from 'components/Layout';
import { selectStoreInfo } from 'redux/preference/selector';
import withServerSideProps from 'hoc/serverSideProps';
import { WEB_URL } from '@common//constant/url';

const Site: FC<any> = ({ id }) => {
  const dispatch = useAppDispatch();
  const pageDetail = useAppSelector((state) => state.SiteSlice.pageDetail);
  const storeInfo = useAppSelector(selectStoreInfo);

  useEffect(() => {
    dispatch(getPageStart(id));
  }, [id]);

  return (
    <Layout {...storeInfo} canonicalPath={`${WEB_URL.SITE}/${id}`}>
      <div className="about-us">
        <div className="container">
          <h6 className="ant-typography title">{pageDetail?.title}</h6>
          <div
            dangerouslySetInnerHTML={{
              __html: convertStoreKey(pageDetail?.content, {
                storeName: pageDetail?.storeName,
                chainName: pageDetail?.chainName,
                storeEmail: pageDetail?.storeEmail,
              }),
            }}
            className="content blog-detail__content"
          />
        </div>
      </div>
    </Layout>
  );
};

export default withTranslation('common')(Site);

export const getServerSideProps = withServerSideProps((context: any) => {
  const { ctx, props, redirect } = context || {};
  const { params } = ctx || {};

  return {
    props: {
      ...props,
      ...params,
    },
    redirect,
  };
}, true);
