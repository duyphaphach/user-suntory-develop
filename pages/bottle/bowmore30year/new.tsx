/* eslint-disable react/no-unescaped-entities */
import { WEB_URL } from '@common//constant/url';
import FakeContent from '@components//pages/bottle/bowmore30year/FakeContent';
import SectionHero from '@components//pages/bottle/bowmore30year/SectionHero';
import SectionPromotion1 from '@components//pages/bottle/bowmore30year/SectionPromotion1';
import SectionPromotion2 from '@components//pages/bottle/bowmore30year/SectionPromotion2';
import { useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import withServerSideProps from 'hoc/serverSideProps';
import { ReactLenis, useLenis } from 'lenis/react';
import { GetServerSideProps } from 'next';
import { withTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { selectStoreInfo } from 'redux/preference/selector';

function Bottle() {
  const router = useRouter();
  const storeInfo = useAppSelector(selectStoreInfo);

  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (lenis) {
      lenis.stop();
      lenis.start();
    }
  }, [lenis]);

  useEffect(() => {
    if (lenis) {
      lenis.start();
    }
  }, [router?.pathname]);

  return (
    <ReactLenis root>
      <Layout {...storeInfo} canonicalPath={WEB_URL.BOTTLE}>
        <div className="home-page-lagrange bottle">
          <SectionHero />
          <SectionPromotion1 />
          <SectionPromotion2 />
          <FakeContent />
        </div>
      </Layout>
    </ReactLenis>
  );
}

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);

export default withTranslation('common')(Bottle);
