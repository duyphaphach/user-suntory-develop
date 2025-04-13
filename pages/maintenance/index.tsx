import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import { Image, Typography } from 'antd';
import { useRouter } from 'next/router';

import Layout from '@components//Layout';
import { selectStoreInfo } from 'redux/preference/selector';
import { selectMaintainMode } from 'redux/maintain/selector';
import { useAppSelector } from '@common//customHook/store';
import MaintainanceImg from 'public/images/maintainance.png';
import withServerSideProps from 'hoc/serverSideProps';

const { Title, Paragraph } = Typography;

const Maintainance = () => {
  const router = useRouter();

  const { t } = useTranslation('common');
  const { isMaintaining, hasInit } = useAppSelector(selectMaintainMode);
  const storeInfo = useAppSelector(selectStoreInfo);

  const { name } = storeInfo;

  useEffect(() => {
    if (!isMaintaining && hasInit) {
      router.replace('/');
    }
  }, [isMaintaining, router, hasInit]);

  return (
    <Layout notShowFooter notShowHeader className="maintain-layout" {...storeInfo}>
      <Paragraph>{name}</Paragraph>
      <div className="maintain__content">
        <Image preview={false} src={MaintainanceImg} alt="Maintainance" />
        <Title level={1}>{t('maintainance.title')}</Title>
        <div className="ant-typography" dangerouslySetInnerHTML={{ __html: t('maintainance.content') }}></div>
      </div>
    </Layout>
  );
};

export default withTranslation('common')(Maintainance);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => {
  const { props } = context || {};

  return {
    props: {
      ...props,
    },
  };
});
