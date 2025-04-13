/* eslint-disable react/no-unescaped-entities */
import { useTranslation, withTranslation } from 'next-i18next';
import { GetServerSideProps } from 'next';

import { useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import { selectStoreInfo } from 'redux/preference/selector';
import { handleDynamicUrl, WEB_URL } from '@common//constant/url';
import withServerSideProps from 'hoc/serverSideProps';
import ImageWithText from '@components//pages/Home/components/ImageWithText';
import introducing2 from 'public/marketplace/introducing2.png';
import bowmore30year from 'public/marketplace/bowmore-30-year.png';
import tasting1 from 'public/marketplace/tasting-1.png';
import tasting2 from 'public/marketplace/tasting-2.png';
import tasting3 from 'public/marketplace/tasting-3.png';
import tasting4 from 'public/marketplace/tasting-4.png';
import { useRouter } from 'next/router';
import Anchor from '@components//Anchor';
import { useEffect, useRef } from 'react';

function Bottle() {
  const { t } = useTranslation();
  const router = useRouter();
  const storeInfo = useAppSelector(selectStoreInfo);
  const defaultLink = handleDynamicUrl(storeInfo?.domain, WEB_URL.BOTTLE);
  const topTitle = useRef<HTMLDivElement>(null);
  const bowmoreImage = useRef<HTMLImageElement>(null);
  const handleRedirectPage = () => {
    router.push(defaultLink);
  };
  useEffect(() => {
    const handleScroll = () => {
      if (!topTitle.current) return;

      const scrollY = window.scrollY;
      const fadeOutDistance = 300;
      const opacity = Math.max(0, 1 - scrollY / fadeOutDistance);
      topTitle.current.style.opacity = opacity.toString();
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      if (!bowmoreImage.current) return;

      const scrollY = window.scrollY;
      const fadeOutDistance = 50;
      const rotate = Math.min(15, scrollY / 50);
      const translateX = Math.min(45, scrollY / 2);
      bowmoreImage.current.style.transform = `rotate(${rotate}deg) translateX(${translateX}%)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.BOTTLE}>
      <div className="home-page-lagrange home-page-marketplace bottle">
        <div className="bottle-main-title" ref={topTitle}>
          <h1 className="page-title">{t('marketplace.bottle_30year_section1_title')}</h1>
          <div className="navigate-btn">
            <Anchor className="btn-link">{t('marketplace.step_into_legacy')}</Anchor>
          </div>
        </div>
        <div className="container bowmore-image">
          <img ref={bowmoreImage} src={bowmore30year} alt="bowmore_30_years" className="bowmore-image" />
        </div>
        <div className="bottle-second-title">
          <h3 className="page-title">{t('marketplace.bottle_30year_section2_title')}</h3>
          <p className="page-content">{t('marketplace.bottle_30year_section2_desc')}</p>
          <div className="navigate-btn">
            <Anchor className="btn-link">{t('marketplace.step_into_legacy')}</Anchor>
          </div>
        </div>
        <ImageWithText
          sectionConfig={{
            images: [
              {
                image: bowmore30year,
                subText: t('marketplace.bottle_30year_section3_desc'),
                text: t('marketplace.bottle_30year_section3_title'),
                buttonText: t('marketplace.step_into_legacy'),
                buttonLink: '/discover',
                imagePosition: 'left',
              },
            ],
            fullWidth: true,
            position: 'left',
          }}
          sectionId="imageDashboard_0"
        />
        <section className="tasting">
          <h5 className="subtitle">{t('marketplace.bottle_section2_desc')}</h5>
          <h3 className="title">{t('marketplace.bottle_section2_title')}</h3>
          <div className="container">
            {[
              {
                subTitle: t('marketplace.bottle_tasting_title1'),
                title: t('marketplace.bottle_tasting_subtitle1'),
                description: t('marketplace.bottle_tasting_desc1'),
                image: tasting1,
              },
              {
                subTitle: t('marketplace.bottle_tasting_title2'),
                title: t('marketplace.bottle_tasting_subtitle2'),
                description: t('marketplace.bottle_tasting_desc2'),
                image: tasting2,
              },
              {
                subTitle: t('marketplace.bottle_tasting_title3'),
                title: t('marketplace.bottle_tasting_subtitle3'),
                description: t('marketplace.bottle_tasting_desc3'),
                image: tasting3,
              },
              {
                subTitle: t('marketplace.bottle_tasting_title4'),
                title: t('marketplace.bottle_tasting_subtitle4'),
                description: t('marketplace.bottle_tasting_desc4'),
                image: tasting4,
              },
            ].map((item, index) => (
              <div key={index} className="content">
                <img src={item.image} alt="tasting" />
                <p className="content-sub-title">{item.title}</p>
                <p className="content-title">{item.subTitle}</p>
                <p className="content-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="section-component5">
          <div className="section-component5__description">{t('marketplace.section5_title')}</div>
          <div className="btn-join" onClick={handleRedirectPage}>
            {t('marketplace.section5_btn')}
          </div>
        </section>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);

export default withTranslation('common')(Bottle);
