export const WEB_URL = {
  HOME: '/',
  MAINTAIN: '/maintenance',
  PASSWORD: '/password',
  PAGE404: '/error',
  SEARCH: '/search',
  PROFILE: '/profile',
  DISCOVER: '/discover',
  COLLECTION: '/collection',
  NOT_FOUND: '/404',
  NFT: '/nft',
  CLOSE: '/close',
  BLOG: '/blog',
  ACTIVITY: '/activity',
  BOX: '/mystery-box',
  BOX_EVENT: '/box-event',
  AIRDROP: '/airdrop',
  SITE: '/site',
  BURN_REDEEM: '/burn-redeem',
  TERMS_OF_SERVICE: '/terms-of-service',
  PRIVACY_POLICY: '/privacy-policy',
  BOTTLE: '/bottle',
};

export const NO_REDIRECT_LANGUAGE_URLS = [WEB_URL.NOT_FOUND];
export const NO_NETWORK_CHECK_URLS = [WEB_URL.PAGE404, WEB_URL.CLOSE];
export const NO_THEME_URLS = [WEB_URL.CLOSE];

export const handleDynamicUrl = (domain: string, baseUrl: string) => {
  const suntoryHost = process.env.NEXT_PUBLIC_DOMAIN?.replace('https://', '') || '';
  const preDomain = domain?.split('.')?.[0];
  if (!domain || !domain?.includes(suntoryHost)) {
    return baseUrl;
  } else {
    return `${process.env.NEXT_PUBLIC_DOMAIN}/${preDomain}${baseUrl}`;
  }
};
