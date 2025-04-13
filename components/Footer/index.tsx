import { Divider, Space, Typography } from 'antd';
import cx from 'classnames';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import React, { Fragment, useMemo } from 'react';
import { FEATURE_KEY } from '@common//constant/subcriptionPlan';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import { useCheckFeatureWithPlan } from '@common//customHook/useSubcriptionPlan';
import { KEY_RENDER_COMPONENT } from 'common/constant';
import LinkComponent from 'components/Base/Link';
import Logo from 'components/Base/Logo';
import StyleContainer from 'components/Base/Wrapper';
import PoweredBy from 'public/images/power.jpeg';
import { selectConfigFooter } from 'redux/config/selector';
import FooterNavigation from './FooterNavigation';
import { omit } from 'lodash';
import { selectStoreInfo, selectStoreRebrandable } from 'redux/preference/selector';
import { checkCustomTheme } from 'utils';
import logo_footer from 'public/lagrange/logo_footer.png';
import email from 'public/lagrange/email.png';
import call from 'public/lagrange/call.png';
import instagram from 'public/lagrange/instagram.png';
import global from 'public/lagrange/global.png';
import linkedin from 'public/lagrange/linkedin.png';
import { useRouter } from 'next/router';

const { Title, Paragraph } = Typography;

type FooterProps = Record<string, never>;

const Footer: React.FC<FooterProps> = ({}) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { asPath } = router;
  const configFooter = useAppSelector(selectConfigFooter);
  const rebrandable = useAppSelector(selectStoreRebrandable);
  const store = useAppSelector(selectStoreInfo);
  const isCustomTheme = checkCustomTheme(asPath);
  const recursivelyRenderChild = (item: any): any => {
    const itemList = item?.components ? Object.values(item.components) : [];
    if (!itemList.length) return null;
    return itemList.map((item: any, index: any) => {
      const childItemList = item?.components ? Object.values(item.components) : [];
      if (childItemList.length) {
        switch (item.type) {
          case KEY_RENDER_COMPONENT.LIST:
            return (
              <StyleContainer
                className={item.className}
                key={index}
                direction={item.direction}
                items={item.components}
                gap={item.gap}
                {...item}
              >
                {recursivelyRenderChild(item)}
              </StyleContainer>
            );
          case KEY_RENDER_COMPONENT.LINK_SECTION:
            const listLinks = item?.components?.list?.components;
            let allItemHasLink = true;
            if (listLinks) {
              allItemHasLink = !!Object.values(listLinks).reduce((acc, cur: any) => (acc += cur.link), '');
            }
            if (item.key === 'footer-list1-section1') return null;
            return (
              <StyleContainer
                className={item.className}
                key={index}
                direction={item.direction}
                items={item.components}
                gap={item.gap}
                {...item}
              >
                {allItemHasLink && <Title level={5}>{item.text}</Title>}
                {recursivelyRenderChild(item)}
              </StyleContainer>
            );
        }
        return recursivelyRenderChild(item);
      } else {
        switch (item.type) {
          case KEY_RENDER_COMPONENT.LOGO:
            return (
              <StyleContainer
                className={item.className}
                direction={item.direction}
                items={item.components}
                gap={item.gap}
                key={index}
                {...item}
              >
                <Link href={handleDynamicUrl(store?.domain, '')}>
                  <a>
                    <Logo key={index} data={item} />
                    <Paragraph>{item.subText}</Paragraph>
                  </a>
                </Link>
              </StyleContainer>
            );
          case KEY_RENDER_COMPONENT.LINK || KEY_RENDER_COMPONENT.LINK_MEDIA:
            return <LinkComponent key={index} data={item} />;
        }
      }
    });
  };
  const { enableFeature } = useCheckFeatureWithPlan({ featureKey: FEATURE_KEY.NFTIFY_TRADEMARK, checkBoolean: true });

  const recursivelyRender = useMemo(() => {
    if (configFooter) {
      const { direction, components, gap, footerCopyRight, showPoweredBy: showPoweredByBool } = configFooter || {};
      const showPoweredBy = showPoweredByBool && enableFeature && !rebrandable;
      const footerNavValues = configFooter?.components?.navigation?.menus || [];
      const footerFirstItem = { logo: configFooter?.components?.logo };
      const footerLastItems = omit(configFooter?.components, ['logo', 'navigation']);

      return (
        <Fragment>
          <StyleContainer className="container" direction={direction} items={components} gap={gap} {...configFooter}>
            {recursivelyRenderChild({ ...configFooter, components: footerFirstItem })}
            <FooterNavigation footerNavValues={footerNavValues} />
            {recursivelyRenderChild({
              ...configFooter,
              components: footerLastItems,
            })}
          </StyleContainer>

          <div
            className={cx('footer__copyright', {
              'no-height': !footerCopyRight && !showPoweredBy,
            })}
          >
            <div
              className={cx('container', {
                'space-between': footerCopyRight && showPoweredBy,
              })}
            >
              <Paragraph>{t('footer.copyright')}</Paragraph>
              {showPoweredBy && (
                <Link href="">
                  {/* <a target="_blank" rel="norreferer"> */}
                  <Space>
                    <img src={PoweredBy} alt="Powered By" width={20} />
                    <Paragraph>{t('footer.poweredBy')}</Paragraph>
                  </Space>
                  {/* </a> */}
                </Link>
              )}
            </div>
          </div>
        </Fragment>
      );
    }
    return <div className="container"></div>;
  }, [configFooter, recursivelyRenderChild]);

  const handleRedirectPage = () => {
    return router.push(
      {
        pathname: handleDynamicUrl(store?.domain, `${WEB_URL.PROFILE}`),
        query: { tab: 'myAccount' },
      },
      undefined,
    );
  };

  return isCustomTheme ? (
    <footer id="footer-lagrange">
      <div className="lagrange-footer-wrapper">
        <div className="lagrange-footer">
          <img src={logo_footer} className="logo-footer" />
          <div className="footer-link">
            <div className="title">Link</div>
            <div className="footer-link-content">
              <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.TERMS_OF_SERVICE}`)}>
                <div className="content">Terms of Service</div>
              </Link>
              <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.PRIVACY_POLICY}`)}>
                <div className="content">Privacy Policy</div>
              </Link>
              {/* <div className="content" onClick={handleRedirectPage}>
                My account
              </div> */}
            </div>
          </div>
          {/* <div className="contact-us">
            <div className="title">Contact Us</div>
            <div className="content-icon">
              <img src={email} />
              <div className="content-email">contact@chateau-lagrange.com</div>
            </div>
            <div className="content-icon">
              <img src={call} />
              <div className="content-email">+33-5-56-73-3838</div>
            </div>
          </div> */}
          <div className="social">
            <div className="title">Social Media</div>
            <Space>
              <a href="https://www.instagram.com/chateaulagrange/?hl=en" target="_blank" rel="noreferrer">
                <img src={instagram} />
              </a>
              <a href="https://chateau-lagrange.com/en/" target="_blank" rel="noreferrer">
                <img src={global} />
              </a>
              <a
                href="https://www.linkedin.com/company/ch%C3%A2teau-lagrange/?originalSubdomain=fr"
                target="_blank"
                rel="noreferrer"
              >
                <img src={linkedin} />
              </a>
            </Space>
          </div>
        </div>
        <div className="copy-right">©2024 Copyright Château Lagrange. All Rights Reserved.</div>
      </div>
    </footer>
  ) : (
    <footer id="footer">{recursivelyRender}</footer>
  );
};

export default Footer;
