import { useWeb3React } from '@web3-react/core';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FC, useEffect } from 'react';

import { defaultButton } from '@common//constant/buttonConfig';
import { deactivateConnect } from '@common//customHook';
import { getHostStore, useAppDispatch, useAppSelector } from '@common//customHook/store';
import Button from '@components//Base/Button';
import Layout from 'components/Layout';
import { wrapper } from 'redux/configStore';
import { logout } from 'redux/home/slice';
import { selectIsStoreClose, selectStoreInfo } from 'redux/preference/selector';
import { getStoreInfoStart } from 'redux/preference/slice';
import { getSummaryStore } from 'services/Config';
import NftifyLogo from '../../public/svg/nftify.svg';

const StoreClose: FC<any> = ({ host, summaryStore }) => {
  const { t } = useTranslation('common');
  const { name } = summaryStore || {};

  const dispatch = useAppDispatch();

  const storeInfo = useAppSelector(selectStoreInfo);
  const isStoreClose = useAppSelector(selectIsStoreClose);

  const { connector, isActive } = useWeb3React();

  useEffect(() => {
    dispatch(
      getStoreInfoStart({
        host,
      }),
    );
  }, []);

  useEffect(() => {
    if (!!isStoreClose) {
      if (isActive) {
        deactivateConnect(connector);
      }
      dispatch(logout());
    }
  }, [isStoreClose, isActive]);

  return (
    <Layout className="close-page" {...storeInfo} notShowFooter notShowHeader>
      <div>
        <div>
          <h5>Sorry, this NFT marketplace is currently unavailable.</h5>
          <p>Contact the {name} team directly for more details.</p>
          {/* <a href="https://nftify.network/" target="_blank" rel="noreferrer">
            <Button data={defaultButton}>Go to our website</Button>
          </a> */}
        </div>

        {/* <section>
          <div>
            <p>Are you the marketplace owner?</p>
            <span>
              Having trouble accessing your store?
              <br />
              <a href="https://support.nftify.network/hc/en-us/requests/new" target="_blank" rel="noreferrer">
                Submit a ticket
              </a>{' '}
              to get support from the NFTify team
              <br />
              or simply{' '}
              <a href="https://app.nftify.network/setting/plan" target="_blank" rel="noreferrer">
                subscribe to a plan{' '}
              </a>
              to activate {name} again.
            </span>
          </div>
          <div>
            <p>Open a new NFT marketplace on NFTify</p>
            <span>
              Start a 30-day free trial with no strings attached
              <br />{' '}
              <a
                style={{ fontWeight: 'bold' }}
                href="https://app.nftify.network/register?step=SIGN_UP"
                target="_blank"
                rel="noreferrer"
              >
                Sign up now
              </a>
            </span>
          </div>
        </section> */}
      </div>
      {/* <footer>
        <div>
          <span>Powered by</span>
          <div>
            <img src={NftifyLogo} />
          </div>
        </div>
      </footer> */}
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps(() => async (ctx: any) => {
  const { locale, req, query } = ctx;
  const host = getHostStore(req);
  console.log('🚀 ~ getServerSideProps ~ host close:', host);
  const response = await getSummaryStore(host);

  if (response?.data) {
    return {
      props: {
        ...(await serverSideTranslations(locale, ['common'])),
        host,
        summaryStore: response?.data,
      },
    };
  } else {
    return {
      notFound: true,
    };
  }
});

export default withTranslation('common')(StoreClose);
