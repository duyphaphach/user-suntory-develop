import { FC, useEffect, useState } from 'react';
import { withTranslation, useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useWeb3React } from '@web3-react/core';
import Link from 'next/link';
import { GetServerSideProps } from 'next';
import { Typography } from 'antd';
import { useRouter } from 'next/router';
import nookies from 'nookies';

import { wrapper } from 'redux/configStore';
import Layout from 'components/Layout';
import Button from '@components//Base/Button';
import { getHostStore, useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectIsStoreClose, selectStoreInfo } from 'redux/preference/selector';
import { getStoreInfoStart } from 'redux/preference/slice';
import { logout } from 'redux/home/slice';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { defaultButton } from '@common//constant/buttonConfig';
import { PUBLISH_PASSWORD } from '@common//constant';
import { deactivateConnect } from '@common//customHook';

const { Title, Paragraph } = Typography;

const Error: FC<any> = ({ queryParam }) => {
  const { t } = useTranslation('common');

  const dispatch = useAppDispatch();

  const router = useRouter();
  const { locale } = router;

  const [redirectLink, setRedirectLink] = useState(WEB_URL.HOME);

  const storeInfo = useAppSelector(selectStoreInfo);
  const isStoreClose = useAppSelector(selectIsStoreClose);

  const { isActive, connector } = useWeb3React();

  useEffect(() => {
    const { host, role, password } = queryParam || {};

    dispatch(
      getStoreInfoStart({
        host,
        query: { role, password },
      }),
    );
  }, []);

  useEffect(() => {
    if (!!isStoreClose) {
      setRedirectLink('');
      if (isActive) {
        deactivateConnect(connector);
      }
      dispatch(logout());
    }
  }, [isStoreClose, isActive]);

  return (
    <Layout className="page-404-wrapper" {...storeInfo}>
      <div>
        <Title level={1}>404</Title>
        <Title level={5}>{t('404.subTitle')}</Title>
        <Paragraph>{t('404.text')}</Paragraph>
        {redirectLink && (
          <Link href={handleDynamicUrl(storeInfo?.domain, redirectLink)} locale={locale}>
            <a>
              <Button data={defaultButton}>{t('404.link')}</Button>
            </a>
          </Link>
        )}
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps(() => async (ctx: any) => {
  const { locale, req, query } = ctx;
  const { role, password } = query || {};
  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const host = getHostStore(req);
  console.log('🚀 ~ getServerSideProps ~ host error:', host);
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
      queryParam: {
        host,
        role: role || '',
        password: password || publishPassword || '',
      },
    },
  };
});

export default withTranslation('common')(Error);
