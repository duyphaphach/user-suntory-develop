import { useMemo, useEffect } from 'react';
import { useTranslation, withTranslation } from 'next-i18next';
import { GetServerSideProps } from 'next';
import { get } from 'lodash';
import { useRouter } from 'next/router';

import Banner from '@components//pages/Home/components/Banner';
import HighLight from '@components//pages/Home/components/HighLight';
import CollectionComponent from '@components//pages/Home/components/Collection';
import Category from '@components//pages/Home/components/Category';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { selectConfig, selectLayout, selectScrollId } from 'redux/config/selector';
import { getStatusDiscover } from 'redux/layout/slice';
import Layout from 'components/Layout';
import { BREAKPOINT_SM, SELL_STATUS } from '@common//constant';
import { selectStoreInfo } from 'redux/preference/selector';
import { KEY_THEME_SETTING } from '@common//constant/themeSetting';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { setScrollToSection } from 'redux/config/slice';
import { SCROLL_OFFSET } from '@common//customHook/preview';
import NFTCollection from '@components//pages/Home/components/NFTCollection';
import BlogCollection from '@components//pages/Home/components/BlogCollection';
import withServerSideProps from 'hoc/serverSideProps';
import EmailSubcribe from '@components//pages/Home/components/EmailSubcribe';
import ImageWithText from '@components//pages/Home/components/ImageWithText';
import VideoSection from '@components//pages/Home/components/Video';
import RichText from '@components//pages/Home/components/RichText';
import LogoSection from '@components//pages/Home/components/Logo';

import impossibleShapes from 'public/lagrange/impossible-shapes.png';
import rhomboidShape from 'public/lagrange/rhomboid-shape.png';
import starburstShape from 'public/lagrange/starburst-shape.png';
import lagrange_section1 from 'public/lagrange/lagrange_section1.png';
import lagrange_section2 from 'public/lagrange/lagrange_section2.png';
import lagrange_section3 from 'public/lagrange/lagrange_section3.png';
import lagrange_section1_mobile from 'public/lagrange/lagrange_section1_mobile.png';
import lagrange_section2_mobile from 'public/lagrange/lagrange_section2_mobile.png';
import lagrange_section3_mobile from 'public/lagrange/lagrange_section3_mobile.png';
import banner1 from 'public/lagrange/banner1.png';
import banner2 from 'public/lagrange/banner2.png';
import banner3 from 'public/lagrange/banner3.png';
import beyond_vintage from 'public/lagrange/beyond_vintage.png';
import bannerMkp from 'public/marketplace/banner-mkp.png';
import avax_token from 'public/marketplace/avax-token-logo.png';
import bowmore from 'public/marketplace/bowmore-logo.png';
import beychevelle from 'public/marketplace/beychevelle-logo.png';
import avax_suntory_logo from 'public/marketplace/logo-avalance-suntory.png';
import introducing1 from 'public/marketplace/introducing1.png';
import introducing2 from 'public/marketplace/introducing2.png';
import introducing3 from 'public/marketplace/introducing3.png';
import avaxLogo from 'public/marketplace/avalanche-avax-logo.png';
import eventLogo from 'public/marketplace/event-logo.png';
import map from 'public/lagrange/map.png';
import { Form, Formik } from 'formik';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { Button } from 'antd';
import { checkCustomTheme, checkMkpTheme, useWindowSize } from 'utils';
import MailchimpForm from './MailchimpForm';
import Link from 'next/link';
import { UpOutlined } from '@ant-design/icons';

const Home: React.FC = ({}) => {
  const router = useRouter();
  const { t } = useTranslation('common');
  const { locale, asPath } = router;
  const dispatch = useAppDispatch();
  const initialValues = {
    name: '',
    email: '',
    message: '',
  };
  const [width] = useWindowSize();
  const storeInfo = useAppSelector(selectStoreInfo);
  console.log('🚀 ~ storeInfo:', storeInfo);
  const sectionsConfig = useAppSelector(selectLayout);
  const sectionScrollId = useAppSelector(selectScrollId);
  const layoutConfig = useAppSelector(selectConfig);
  const isCustomTheme = checkCustomTheme(asPath);
  const isMkpTheme = checkMkpTheme(asPath);
  console.log('🚀 ~ isCustomTheme:', isCustomTheme);
  const browserAll = (status: string) => () => {
    dispatch(getStatusDiscover(status));
    router.push(handleDynamicUrl(storeInfo?.domain, WEB_URL.DISCOVER), undefined, { locale });
  };

  useEffect(() => {
    if (sectionScrollId) {
      const el = document.getElementById(sectionScrollId)?.offsetTop;
      if (el) {
        window.scrollTo({
          top: el - SCROLL_OFFSET,
          behavior: 'smooth',
        });
      }
      dispatch(setScrollToSection(''));
    }
  }, [sectionScrollId]);

  const RenderSections = useMemo(() => {
    return sectionsConfig.map((section: any) => {
      const { componentType, configPosition, isHiding, sectionId } = section || {};
      const sectionConfig = get(layoutConfig, configPosition?.split('-') || []);

      if (isHiding) {
        return null;
      }

      switch (componentType) {
        case KEY_THEME_SETTING.BANNER: {
          return <Banner key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} />;
        }
        case KEY_THEME_SETTING.HIGHLIGHT: {
          return (
            <HighLight key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
        case KEY_THEME_SETTING.PRODUCT: {
          return (
            <CollectionComponent
              key={sectionId}
              sectionId={sectionId}
              browserAll={browserAll}
              status={SELL_STATUS.ALL}
              sectionConfig={sectionConfig}
              layoutConfig={section}
            />
          );
        }
        case KEY_THEME_SETTING.CATEGORY: {
          return (
            <Category
              key={sectionId}
              sectionId={sectionId}
              browserAll={browserAll}
              sectionConfig={sectionConfig}
              layoutConfig={section}
            />
          );
        }
        case KEY_THEME_SETTING.COLLECTION: {
          return (
            <NFTCollection key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
        case KEY_THEME_SETTING.BLOG: {
          return (
            <BlogCollection
              key={sectionId}
              sectionId={sectionId}
              sectionConfig={sectionConfig}
              layoutConfig={section}
            />
          );
        }
        case KEY_THEME_SETTING.EMAIL: {
          return (
            <EmailSubcribe key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
        case KEY_THEME_SETTING.IMAGE_WITH_TEXT: {
          return (
            <ImageWithText key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
        case KEY_THEME_SETTING.VIDEO: {
          return (
            <VideoSection key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
        case KEY_THEME_SETTING.RICH_TEXT: {
          return (
            <RichText key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
        case KEY_THEME_SETTING.LOGO: {
          return (
            <LogoSection key={sectionId} sectionId={sectionId} sectionConfig={sectionConfig} layoutConfig={section} />
          );
        }
      }
    });
  }, [sectionsConfig, layoutConfig]);

  const defaultLink = handleDynamicUrl(storeInfo?.domain, WEB_URL.DISCOVER);

  const handleRedirectPage = () => {
    router.push(defaultLink);
  };
  const onConfirm = () => {
    console.log('onConfirm');
  };
  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.HOME}>
      {isCustomTheme ? (
        <div className="home-page-lagrange">
          <Banner
            sectionConfig={{
              key: 'banner',
              displayType: 'full',
              images: [
                {
                  image: banner1,
                  subText:
                    'Indulge in a once-in-a-lifetime exclusive access tour to the Chateau Lagrange legacy, while offering the security and benefits of blockchain technology',
                  text: 'Chateau Lagrange: Where tradition meets modern discovery.',
                  buttonText: 'Join the Legacy',
                  buttonLink: '/discover',
                  altText: '',
                },
                {
                  image: banner2,
                  subText:
                    'Indulge in a once-in-a-lifetime exclusive access tour to the Chateau Lagrange legacy, while offering the security and benefits of blockchain technology',
                  text: 'Chateau Lagrange: Where tradition meets modern discovery.',
                  buttonText: 'Join the Legacy',
                  buttonLink: '/discover',
                  altText: '',
                },
                {
                  image: banner3,
                  subText:
                    'Indulge in a once-in-a-lifetime exclusive access tour to the Chateau Lagrange legacy, while offering the security and benefits of blockchain technology',
                  text: 'Chateau Lagrange: Where tradition meets modern discovery.',
                  buttonText: 'Join the Legacy',
                  buttonLink: '/discover',
                  altText: '',
                },
              ],
              opacity: 50,
              autoplay: true,
              ratio: 'none',
              styles: {
                '--section-bg-color-light': '#FFFFFF',
              },
            }}
          />
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  image: beyond_vintage,
                  subText:
                    'For the most discerning, Chateau Lagrange unveils its soul.  Exclusive access beckons you beyond the celebrated vintages.  Explore the meticulously preserved archives, witness the artistry of wine making passed down through generations, and tread the hallowed ground where legendary vintners crafted masterpieces.',
                  text: 'Beyond Vintage, sEE WHERE HISTORY BEGIN',
                  buttonText: 'Join the Legacy',
                  buttonLink: '/discover',
                  titleNote: 'Exclusive Access',
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageWithText_0"
          />
          <div className="section-component3">
            <div className="title-note">Exclusive Experiences</div>
            <div className="title">Crafted for the One Percent</div>
            <div className="card-wrapper">
              <div className="card">
                <img src={starburstShape} />
                <h3>CEO-Hosted Tour</h3>
                <p>
                  {`Journey alongside the visionary leader of Chateau Lagrange. This exclusive CEO-hosted tour delves into
                  the estate's rich history and unveils its future vision.`}
                </p>
              </div>
              <div className="card">
                <img src={impossibleShapes} />
                <h3>Blind Tasting with Classified Growths</h3>
                <p>
                  Sharpen your senses and test your knowledge in an exclusive blind tasting experience. Guided by a wine
                  expert, embark on a journey of olfactory and gustatory exploration.
                </p>
              </div>
              <div className="card">
                <img src={rhomboidShape} />
                <h3>personalized Wine Blending</h3>
                <p>
                  {`Become an artisan for a day in this exclusive personalized wine blending session. Under the tutelage
                  of Chateau Lagrange's esteemed winemaker.`}
                </p>
              </div>
            </div>
          </div>
          <div className="video-title-note">Beyond the Vines</div>
          <div className="video-title">A Video Journey Through Chateau Lagrange</div>
          <div className="video-description">
            {` Immerse Yourself In A Captivating Video Tour Of Château Lagrange, A Prestigious Bordeaux Winery. Go Beyond
            The Screen And Witness Its Opulent Way Of Life, From Sun-Drenched Vineyards To The Magic Of The Cellars.
            This Exclusive Video Experience Is More Than A Journey; It's A Passport To A World Of Unparalleled Luxury.
            Unlock The Secrets Of A Legendary Estate.`}
          </div>
          <VideoSection
            sectionConfig={{
              videoUrl: 'https://www.youtube.com/watch?v=KE0mbvYG4Gc',
              altText: '',
              displayType: 'fixed',
            }}
            layoutConfig={{
              sectionId: 'video_0',
              configPosition: 'extraSection-video_0',
              componentType: 'video',
              title: '',
            }}
          />
          <div className="section-component5">
            <div className="section-component5__title-note">Chateu Lagrange</div>
            <div className="section-component5__title">Own a piece of history</div>
            <div className="section-component5__description">
              {`  A rare opportunity awaits: secure your exclusive experience. This isn't just a glimpse inside, it's a
              chance to become part of its prestigious story.`}
            </div>
            <div className="btn-join" onClick={handleRedirectPage}>
              Join the Legacy
            </div>
          </div>
          <div className="section-component6">
            <div className="section-component6__title-note">Galery Photos</div>
            <div className="section-component6__title">Exclusive Experience for you</div>
            <div className="section-component6__description">
              Peek of experience for you, indulge in convivial moments with cherished friends, sharing laughter and the
              exquisite bouquet of a Château Lagrange selection. Embark on a breathtaking aerial journey via private
              helicopter, taking in the sprawling vineyards from a unique perspective . Culminate your experience by
              savoring the legendary taste of a premium Lagrange One vintage, a privilege reserved for discerning
              palates.
            </div>
            <ImageWithText
              sectionConfig={{
                images: [
                  {
                    image: width > 1280 ? lagrange_section1 : lagrange_section1_mobile,
                    subText: '',
                    text: '',
                    buttonText: '',
                    buttonLink: '',
                  },
                  {
                    image: width > 1280 ? lagrange_section2 : lagrange_section2_mobile,
                    subText: '',
                    text: '',
                    buttonText: '',
                    buttonLink: '',
                  },
                  {
                    image: width > 1280 ? lagrange_section3 : lagrange_section3_mobile,
                    subText: '',
                    text: '',
                    buttonText: '',
                    buttonLink: '',
                  },
                ],
                fullWidth: false,
                layoutType: 'mix',
                animation: '',
                opacity: 1,
              }}
              layoutConfig={{
                sectionId: 'imageWithText_2',
                configPosition: 'extraSection-imageWithText_2',
                componentType: 'image_with_text',
                title: 'Image With Text',
              }}
              breakpointLg={BREAKPOINT_SM}
            />
          </div>
          <div className="contact-us-wrapper">
            <MailchimpForm />
            {/* <div className="contact-us">
              <div className="contact-us__title">Contact us</div>
              <div className="contact-us__description">
                Inquire about unlocking your exclusive Château Lagrange experience, or simply connect with us to learn
                more.
              </div>
              <Formik onSubmit={onConfirm} initialValues={initialValues}>
                {({}) => (
                  <Form className="contact-us-form">
                    <FormItem name="name" placeholder="" label="Name" typeInput={TYPE_INPUT.TEXT} />
                    <FormItem name="email" placeholder="" label="Email" typeInput={TYPE_INPUT.TEXT} />
                    <FormItem
                      name="message"
                      label="Message"
                      placeholder="Type your message..."
                      typeInput={TYPE_INPUT.TEXTAREA}
                    />
                    <FormItem
                      name="accept"
                      className="contact-us-accept"
                      content={
                        <span>
                          I accept the{' '}
                          <Link href={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.TERMS_OF_SERVICE}`)}>Terms</Link>
                        </span>
                      }
                      typeInput={TYPE_INPUT.CHECKBOX}
                    />
                    <Button className="btn-contact-us" onClick={handleRedirectPage}>
                      Join the Legacy
                    </Button>
                  </Form>
                )}
              </Formik>
            </div> */}
            <img src={map} />
          </div>
        </div>
      ) : isMkpTheme ? (
        <div className="home-page-lagrange home-page-marketplace">
          <Banner
            sectionConfig={{
              key: 'banner',
              displayType: 'full',
              images: [
                {
                  image: bannerMkp,
                  subText: t('marketplace.banner_sub_title'),
                  text: t('marketplace.banner_title'),
                  buttonText: t('marketplace.step_into_legacy'),
                  buttonLink: '/discover',
                  altText: '',
                },
              ],
              opacity: 50,
              autoplay: true,
              ratio: 'none',
              styles: {
                '--section-bg-color-light': '#FFFFFF',
              },
            }}
          />
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  logoImage: avax_suntory_logo,
                  image: avax_token,
                  subText: t('marketplace.section1_desc'),
                  text: t('marketplace.section1_title'),
                  buttonText: t('marketplace.step_into_legacy'),
                  buttonLink: '/discover',
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageDashboard_0"
          />
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  logoImage: bowmore,
                  image: introducing1,
                  subText: t('marketplace.section2_desc'),
                  text: t('marketplace.section2_title'),
                  buttonText: t('marketplace.step_into_legacy'),
                  buttonLink: '/discover',
                  imagePosition: 'top',
                  learnMore: true,
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageDashboard_0"
          />
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  logoImage: bowmore,
                  image: introducing2,
                  subText: t('marketplace.section3_desc'),
                  text: t('marketplace.section3_title'),
                  buttonText: t('marketplace.step_into_legacy'),
                  buttonLink: '/discover',
                  imagePosition: 'left',
                  learnMore: true,
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageDashboard_0"
          />
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  logoImage: beychevelle,
                  image: introducing3,
                  subText: t('marketplace.section4_desc'),
                  text: t('marketplace.section4_title'),
                  buttonText: t('marketplace.step_into_legacy'),
                  buttonLink: '/discover',
                  learnMore: true,
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageDashboard_0"
          />
          <section className="section-faq container">
            <h2 className="title">{t('faqs.title')}</h2>
            <p className="description">{t('marketplace.faqs_desc')}</p>
            <ul className="list-question">
              {[
                {
                  question: t('marketplace.faqs_question1'),
                },
                {
                  question: t('marketplace.faqs_question2'),
                },
                {
                  question: t('marketplace.faqs_question2'),
                },
              ].map((item, index) => (
                <li key={index} className="question">
                  <p>{item.question}</p>
                  <UpOutlined />
                </li>
              ))}
            </ul>
          </section>
          <section className="section-component5">
            <div className="section-component5__description">{t('marketplace.section5_title')}</div>
            <div className="btn-join" onClick={handleRedirectPage}>
              {t('marketplace.section5_btn')}
            </div>
          </section>
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  image: avaxLogo,
                  subText: t('marketplace.section6_desc'),
                  text: t('marketplace.section6_title'),
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageDashboard_0"
          />
          <ImageWithText
            sectionConfig={{
              images: [
                {
                  image: eventLogo,
                  subText: t('marketplace.section7_desc'),
                  text: t('marketplace.section7_title'),
                },
              ],
              fullWidth: true,
              position: 'left',
            }}
            sectionId="imageDashboard_0"
          />
        </div>
      ) : (
        <div className="home-page">{RenderSections}</div>
      )}
    </Layout>
  );
};

export default withTranslation('common')(Home);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
