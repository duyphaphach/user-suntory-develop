import React from 'react';
import AirdropList from '@components//pages/airdrop/AirdropList';
import { Typography } from 'antd';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import Layout from '../../components/Layout';
import withServerSideProps from '../../hoc/serverSideProps';
import { AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
import { WEB_URL } from '@common//constant/url';

const { Title } = Typography;

const AirdropEvent: React.FC = () => {
  const { t } = useTranslation();
  const storeInfo = useAppSelector(selectStoreInfo);

  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.AIRDROP}>
      <div className="airdrop-page">
        <div className="container">
          <Title className="title mgb-40">{t('airdrop.airdropEvent')}</Title>
          <AirdropList storeId={storeInfo?._id} title={t('airdrop.airdropNow')} status={AIRDROP_EVENT_STATUS.LIVE} />
          <AirdropList
            storeId={storeInfo?._id}
            title={t('airdrop.upcoming')}
            status={AIRDROP_EVENT_STATUS.COMING_SOON}
          />
          <AirdropList storeId={storeInfo?._id} title={t('airdrop.completed')} status={AIRDROP_EVENT_STATUS.ENDED} />
        </div>
      </div>
    </Layout>
  );
};

export default withTranslation('common')(AirdropEvent);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
