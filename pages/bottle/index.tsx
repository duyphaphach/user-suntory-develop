import { useTranslation, withTranslation } from 'next-i18next';
import { GetServerSideProps } from 'next';

import { useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import { selectStoreInfo } from 'redux/preference/selector';
import { handleDynamicUrl, WEB_URL } from '@common//constant/url';
import withServerSideProps from 'hoc/serverSideProps';
import ImageWithText from '@components//pages/Home/components/ImageWithText';
import bowmore12y from 'public/marketplace/bowmore-12y.png';
import tastingSection from 'public/marketplace/tasting-section.png';
import tasting1 from 'public/marketplace/tasting-1.png';
import tasting2 from 'public/marketplace/tasting-2.png';
import tasting3 from 'public/marketplace/tasting-3.png';
import tasting4 from 'public/marketplace/tasting-4.png';
import { useRouter } from 'next/router';

function Bottle() {
  const { t } = useTranslation();
  const router = useRouter();
  const storeInfo = useAppSelector(selectStoreInfo);
  const defaultLink = handleDynamicUrl(storeInfo?.domain, WEB_URL.BOTTLE);
  const handleRedirectPage = () => {
    router.push(defaultLink);
  };
  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.BOTTLE}>
      <div className="home-page-lagrange home-page-marketplace bottle">
        <ImageWithText
          sectionConfig={{
            images: [
              {
                image: bowmore12y,
                subText: t('marketplace.bottle_section1_desc'),
                text: t('marketplace.bottle_section1_title'),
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
        <ImageWithText
          sectionConfig={{
            images: [
              {
                image: tastingSection,
                subText: t('marketplace.bottle_section3_desc'),
                text: t('marketplace.bottle_section3_title'),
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
