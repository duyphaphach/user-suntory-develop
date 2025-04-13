import type { FC } from 'react';
import { Typography } from 'antd';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import Layout from '../../components/Layout';
import withServerSideProps from '../../hoc/serverSideProps';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
import { WEB_URL } from '@common//constant/url';
import { BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';
import BurnRedeemList from '@components//pages/burn-redeem/BurnRedeemList';

const { Title } = Typography;

const BurnRedeem: FC = () => {
  const { t } = useTranslation();
  const storeInfo = useAppSelector(selectStoreInfo);

  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.BURN_REDEEM}>
      <div className="airdrop-page">
        <div className="container">
          <Title className="title mgb-40">{t('redeem.burnRedeem')}</Title>
          <BurnRedeemList storeId={storeInfo?._id} title={t('redeem.liveNow')} status={BURN_REDEEM_STATUS.LIVE} />
          <BurnRedeemList
            storeId={storeInfo?._id}
            title={t('redeem.upcoming')}
            status={BURN_REDEEM_STATUS.COMING_SOON}
          />
          <BurnRedeemList storeId={storeInfo?._id} title={t('redeem.completed')} status={BURN_REDEEM_STATUS.ENDED} />
        </div>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);

export default withTranslation('common')(BurnRedeem);
