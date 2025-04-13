import { FC } from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { NextSeo } from 'next-seo';
import Header from '@components//Header';
import Footer from 'components/Footer';
import usePreviewMode from '@common//customHook/preview';
import { getLocation } from 'utils';
import { useDarkmode, usePasswordMode, useRedirectClient } from '@common//customHook';
import PublishSection from '../PublishSection';
import { SiteLinksSearchBoxJsonLd } from 'next-seo';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo, selectStoreUrl } from 'redux/preference/selector';
import { DEFAULT_KEYWORD } from '@common//constant/seo';
const Layout: FC<{
  children: any;
  title?: string;
  notShowFooter?: boolean;
  notShowHeader?: boolean;
  className?: string;
  metaDescription?: string;
  socialImageUrl?: string;
  name?: string;
  faviconImageUrl?: string;
  canonicalPath?: string;
}> = ({
  children,
  title = '',
  notShowFooter,
  notShowHeader,
  className,
  metaDescription,
  socialImageUrl,
  name = '',
  faviconImageUrl,
  canonicalPath,
}) => {
  usePreviewMode();
  usePasswordMode();
  useRedirectClient();
  useDarkmode();

  const titlePage = title ? title : `Find the best NFTs at ${name}`;
  const descriptionPage = metaDescription || ``;
  const defaultPreviewImage = '';

  const storeInfo = useAppSelector(selectStoreInfo);
  const fullDomain = useAppSelector(selectStoreUrl);
  const { keyword } = storeInfo || {};
  const schemaBoxStatus = storeInfo?.advanceSEO?.schemaBoxStatus;

  return (
    <Spin
      indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}
      // spinning={loadin5g}
      spinning={false}
    >
      <div className={className}>
        {schemaBoxStatus && (
          <SiteLinksSearchBoxJsonLd
            url={fullDomain}
            potentialActions={[
              {
                target: `${fullDomain}/search?value`,
                queryInput: 'search_term_string',
              },
            ]}
          />
        )}
        <NextSeo
          title={titlePage}
          description={descriptionPage}
          twitter={{
            cardType: 'summary_large_image',
            site: getLocation(),
          }}
          canonical={canonicalPath ? `${fullDomain}${canonicalPath}` : undefined}
          openGraph={{
            title: titlePage,
            description: descriptionPage,
            images: [
              {
                url: socialImageUrl ? socialImageUrl : defaultPreviewImage,
                alt: titlePage,
                type: 'image/jpeg',
              },
            ],
          }}
          additionalLinkTags={[
            {
              rel: 'icon',
              type: 'image/png',
              href: (faviconImageUrl || undefined) as any,
            },
          ]}
          additionalMetaTags={[
            {
              name: 'viewport',
              content: 'initial-scale=1.0, width=device-width',
            },
            {
              name: 'keywords',
              content: keyword || DEFAULT_KEYWORD,
            },
            {
              name: 'author',
              content: 'Suntory',
            },
          ]}
        />

        {!notShowHeader && <Header />}
        {children}
        {!notShowFooter && <Footer />}
        <PublishSection />
      </div>
    </Spin>
  );
};

export default Layout;
