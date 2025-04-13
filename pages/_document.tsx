import { THEME_TYPE } from '@common//constant/themeSetting';
import { FEATURE_KEY, FEATURE_PLAN } from '@common//constant/subcriptionPlan';
import Document, { Html, Head, Main, NextScript, DocumentContext } from 'next/document';
import { ServerStyleSheet } from 'styled-components';
import { CUSTOMIZE_FONTS_FAMILY, getThemeColor } from 'utils/theme';
import cx from 'classnames';
import { get } from 'lodash';
export default class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) => sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    const {
      isUnlockDarkmode,
      defaultTheme,
      keyGoogleAnalytic,
      keyFacebookPixelID,
      facebookDnsConfig,
      googleTagManager,
      themeColor,
      themeType,
      fontFamily,
    } = this.props?.__NEXT_DATA__?.props?.pageProps;

    const themeColorCSS = getThemeColor(themeColor?.light, themeColor?.dark, fontFamily?.family);
    let linkFontFamily = '';
    let themeTypeCSS = '';
    if (themeType === THEME_TYPE.GAME_THEME) {
      themeTypeCSS = 'theme-game';
    }
    if (fontFamily?.family && !fontFamily?.isDefault) {
      linkFontFamily = `https://fonts.googleapis.com/css2?family=${fontFamily.family
        .split(' ')
        .join('+')}&display=swap`;
    }
    // const storePlanString = packageType?.toString();
    // const isEnableFeatureGA = get(FEATURE_PLAN, [storePlanString, FEATURE_KEY.GA_INTEGRATE]);
    // const isEnableFeatureFB = get(FEATURE_PLAN, [storePlanString, FEATURE_KEY.FB_INTEGRATE]);
    return (
      <Html>
        <Head>
          {/* Global Site Tag (gtag.js) - Google Analytics */}
          {keyGoogleAnalytic && (
            <>
              <script async src={`https://www.googletagmanager.com/gtag/js?id=${keyGoogleAnalytic}`} />
              <script
                dangerouslySetInnerHTML={{
                  __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${keyGoogleAnalytic}', {
              page_path: window.location.pathname,
            });
          `,
                }}
              />
            </>
          )}
          {/* Facebook pixel */}
          {keyFacebookPixelID && facebookDnsConfig && (
            <meta name="facebook-domain-verification" content={facebookDnsConfig} />
          )}
          {googleTagManager && (
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${googleTagManager}');`,
              }}
            ></script>
          )}
          {keyFacebookPixelID && (
            <>
              <script
                dangerouslySetInnerHTML={{
                  __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function()
  
              {n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)}
              ;
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${keyFacebookPixelID}');
              fbq('track', 'PageView');
          `,
                }}
              />
              <noscript
                dangerouslySetInnerHTML={{
                  __html: `<img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src="https://www.facebook.com/tr?id=${keyFacebookPixelID}&ev=PageView&noscript=1"
            />`,
                }}
              />
            </>
          )}
          {linkFontFamily && <link href={linkFontFamily} rel="stylesheet" />}
        </Head>

        <body className={cx(isUnlockDarkmode && defaultTheme, themeTypeCSS)}>
          {googleTagManager && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${googleTagManager}"
                height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
              }}
            ></noscript>
          )}
          <Main />
          <NextScript />
          <style id="theme-color">{themeColorCSS}</style>
        </body>
      </Html>
    );
  }
}
