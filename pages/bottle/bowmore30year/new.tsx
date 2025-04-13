/* eslint-disable react/no-unescaped-entities */
import { WEB_URL } from '@common//constant/url';
import FakeContent from '@components//pages/bottle/bowmore30year/FakeContent';
import SectionAnimatedBottle from '@components//pages/bottle/bowmore30year/SectionAnimatedBottle';
import SectionHero from '@components//pages/bottle/bowmore30year/SectionHero';
import SectionPromotion1 from '@components//pages/bottle/bowmore30year/SectionPromotion1';
import SectionPromotion2 from '@components//pages/bottle/bowmore30year/SectionPromotion2';
import { useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import withServerSideProps from 'hoc/serverSideProps';
import { GetServerSideProps } from 'next';
import { withTranslation } from 'next-i18next';
import dynamic from 'next/dynamic';
import React, { ComponentType } from 'react';
import { selectStoreInfo } from 'redux/preference/selector';

const ReactLenis: ComponentType<
  any & {
    root?: boolean;
  }
> = dynamic(() => import('lenis/react').then((mod) => mod.ReactLenis), {
  ssr: false,
});

function Bottle() {
  const storeInfo = useAppSelector(selectStoreInfo);

  return (
    <ReactLenis root>
      <Layout notShowHeader {...storeInfo} canonicalPath={WEB_URL.BOTTLE}>
        <div className="home-page-lagrange bottle-new">
          <SectionAnimatedBottle />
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
