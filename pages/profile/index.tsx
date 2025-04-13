import { useEffect, useState } from 'react';
import { useTranslation, withTranslation } from 'next-i18next';
import { Row, Col } from 'antd';
import { GetServerSideProps } from 'next';
import Router, { useRouter } from 'next/router';

import IconUserCircle from 'public/svg/iconUserCirlce';
import IconApps from 'public/svg/iconApps';
import IconMyPurchaseHistory from 'public/svg/iconMyPurchaseHistory';
import IconMyNFT from 'public/svg/iconMyNFT';
import MyAccount from '@components//pages/profile/myAccount';
import Layout from '@components//Layout';
import MyOffer from '@components//pages/profile/myOffer';
import { useAppSelector } from '@common//customHook/store';

import { LIST_ITEM } from '@common//constant';
import PurchaseHistory from '@components//pages/profile/purchaseHistory';
import MyNFT from '@components//pages/profile/myNFT';
import { selectStoreInfo } from 'redux/preference/selector';
import { WEB_URL } from 'common/constant/url';
import withServerSideProps from 'hoc/serverSideProps';
import { handleDynamicUrl } from '@common//constant/url';

function Profile() {
  const [tab, setTab] = useState('');
  const { query, locale } = useRouter();
  const token = useAppSelector((state) => state.AuthenSlice?.token);
  const storeInfo = useAppSelector(selectStoreInfo);

  const { t } = useTranslation();

  useEffect(() => {
    const { tab } = query;
    if (tab) {
      setTab(tab as string);
    }
  }, [query]);

  useEffect(() => {
    if (!token) {
      Router.push(
        handleDynamicUrl(storeInfo?.domain, `${WEB_URL.HOME}`),
        handleDynamicUrl(storeInfo?.domain, `${WEB_URL.HOME}`),
        { locale },
      );
    }
  }, [token]);

  return (
    <Layout {...storeInfo}>
      <div className="profile">
        <div className="container">
          <Row gutter={16} justify="center">
            <Col span={24} className="gutter-row block__right">
              {tab === LIST_ITEM.MY_ACCOUNT && <MyAccount />}
              {tab === LIST_ITEM.MY_OFFER && <MyOffer />}
              {tab === LIST_ITEM.PURCHASE_HISTORY && <PurchaseHistory />}
              {tab === LIST_ITEM.MY_NFT && <MyNFT />}
            </Col>
          </Row>
        </div>
      </div>
    </Layout>
  );
}

export default withTranslation('common')(Profile);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
