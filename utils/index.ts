import {
  HTTP_RESPONSE,
  SORT_TYPE,
  TYPE_CHECK_CURRECY,
  CHAIN_INFO,
  META_DATA_TYPE,
  htmlEntities,
  CHAIN_TYPE_ERC,
  CONTRACT_TOKEN_TYPE,
  SELL_ORDER_STATUS,
  ERROR_METAMASK,
} from '@common//constant';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import BigNumber from 'bignumber.js';
import { debounce, find, get } from 'lodash';
import { useEffect, useState } from 'react';
import { getCloseStoreStatusSuccess } from 'redux/preference/slice';
import { checkCloseStoreApi } from 'services/Config';
import DefaultBannerCollection from 'public/svg/default_banner_collection.svg';
import DefaultBannerCollectionDark from 'public/svg/default_banner_collection_dark.svg';
import DefaultImg from 'public/svg/default.png';
import DefaultImgGame from 'public/images/default_nft_game.png';
import listCountry from 'common/data/country.json';
import { AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';
import moment from 'moment';

BigNumber.config({
  EXPONENTIAL_AT: 100,
});
export function setLocalStorage({ key, data }: { key: string; data: any }): void {
  localStorage.setItem(key, data);
}

export function getItemLocalStorage(key: string) {
  let data;
  if (typeof window !== undefined) {
    data = localStorage.getItem(key);
  }
  return data;
}

export const useWindowSize = () => {
  const [size, setSize] = useState([0, 0]);
  useEffect(() => {
    function updateSize() {
      setSize([window.innerWidth, window.innerHeight]);
    }
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  return size;
};

export function throttle(delay: number, fn: { (arg?: any): void; (arg0: any): any }) {
  let lastCall = 0;
  return function (...args: any) {
    const now = new Date().getTime();
    if (now - lastCall < delay) {
      return;
    }
    lastCall = now;
    return fn(...args);
  };
}

export function isExternalLink(link?: string): boolean {
  const externalLinkPrefix = ['http', 'https', 'tel', 'mailto'];
  return link ? externalLinkPrefix.some((prefix) => link.includes(prefix)) : false;
}

export function passwordStrength(pw: string): number {
  return (
    (/.{8,}/.test(pw) ? 1 : 0) /* at least 8 characters */ *
    ((/[a-z]/.test(pw) ? 1 : 0) /* a lower letter */ +
      (/[A-Z]/.test(pw) ? 1 : 0) /* a upper letter */ +
      (/\d/.test(pw) ? 1 : 0) /* a digit */ +
      (/[^A-Za-z0-9]/.test(pw) ? 1 : 0)) /* a special character */
  );
}

export function getBase64(img: any, callback: any) {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result));
  reader.readAsDataURL(img);
}

export const addThousandsSeperators = (value: any): string => {
  const parts = value.toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  value = parts[1] ? parts.join('.') : parts[0];
  return value;
};

export const formatNetwordAddress = (address = '') => {
  return `${address.slice(0, 11)}...${address.slice(-4)}`;
};

export const convertEToNumber = (value: any, number: any) => {
  BigNumber.config({
    EXPONENTIAL_AT: 100,
  });

  return new BigNumber(value).toNumber() / new BigNumber(10).pow(number).toNumber();
};

export const hideBtnMakeOffer = (values: any, balance: any): boolean => {
  if (values && values.quantity && values.unitPrice) {
    if (values.quantity * values.unitPrice <= balance) {
      return false;
    }
    return true;
  }
  return true;
};

export const convertAddressToDisplayValue = (address: string, lengthBeforeSlice = 9) => {
  if (address?.length < lengthBeforeSlice + 5) {
    return address;
  }
  return address ? address.slice(0, lengthBeforeSlice) + '...' + address.slice(address.length - 4, address.length) : '';
};

export function formatCommaNumber(num: any) {
  if (!num) return 0;
  const p = num.toString().split('.');
  p[0] = p[0]
    .split('')
    .reverse()
    .reduce(function (acc: any, num: any, i: any) {
      return num === '-' ? acc : num + (i && !(i % 3) ? ',' : '') + acc;
    }, '');
  const decimalNumber = p[1]?.replace(/0+$/, '');
  return decimalNumber ? `${p[0]}.${decimalNumber}` : p[0];
}

export const convertPrice = (value: any, coinDecimal: number) => {
  BigNumber.config({
    EXPONENTIAL_AT: 100,
  });
  return new BigNumber(value).multipliedBy(new BigNumber(Math.pow(10, coinDecimal))).toString();
};

export const calculateDiscountPrice = (value: any, discountPercent: number) => {
  return new BigNumber(value)
    .multipliedBy(new BigNumber(100).minus(new BigNumber(discountPercent)))
    .dividedBy(100)
    .toString();
};

export const calculateCost = (quantity: any, unitPrice: any) => {
  return new BigNumber(quantity).multipliedBy(new BigNumber(unitPrice));
};

export const getCurrentTime = () => {
  return Math.floor(new Date().getTime() / 1000).toString();
};

export const convertTokenIdToHex = (tokenId: any) => {
  return tokenId;
};

export const checkSaleQuantity = (saleQuantity: any, soldQuantity: any, quantity: string) => {
  if (saleQuantity && soldQuantity && quantity) {
    const quantifyTmp = new BigNumber(saleQuantity).minus(new BigNumber(soldQuantity));
    return quantifyTmp.isGreaterThanOrEqualTo(new BigNumber(quantity));
  }
  return false;
};

export const greaterThanOrEqualTo = (number1: any, number2: any) => {
  return new BigNumber(number1).isGreaterThanOrEqualTo(new BigNumber(number2));
};

export const checkTypeBuyNow = (type: string) => {
  return TYPE_CHECK_CURRECY.BUY_NOW === type;
};
export const checkTypeBid = (type: string) => {
  return TYPE_CHECK_CURRECY.BID === type;
};

export const addNewLineAfterBrAndPTag = (str: any) => {
  if (!str) {
    return '';
  }
  return str
    .replace(/<br\s*\/?>/gi, '$&\n')
    .replace(/<\/\s?p>/g, '$&\n')
    .replace(/<\/li>/g, '$&\n');
};

export const replaceHtmlEntities = (str: any) => {
  if (!str) {
    return '';
  }
  const textOnly = str.replace(/&[a-z]+;/g, (match: any) => {
    const entity = (htmlEntities as any)?.[match];
    if (entity) {
      return entity;
    }
    return;
  });
  return textOnly;
};

export function stripHtml(html: string) {
  if (!html) {
    return '';
  }
  return replaceHtmlEntities(addNewLineAfterBrAndPTag(html).replace(/<[^>]*>?/gm, ''));
}

export function getBSCLink(txId: string) {
  return `https://rinkeby.etherscan.io/tx/${txId}`;
}

export const convertStoreKey = (content: string, ...props: any) => {
  const { storeName, chainName, storeEmail } = props[0];
  if (content) {
    const replaceStoreName = content.replaceAll('[storeName]', storeName);
    const replaceChainName = replaceStoreName.replaceAll('[chainName]', chainName);
    const replaceStoreEmail = replaceChainName.replaceAll('[emailSupport]', storeEmail);

    return replaceStoreEmail;
  }
  return '';
};

export const convertCoinToDollar = (val: any, rate: any) => {
  const valBig = new BigNumber(val || 0);
  const rateBig = new BigNumber(rate || 0);
  return new BigNumber(valBig).multipliedBy(rateBig).toString() || 0;
};

export const convertStringToNumber = (value: any) => {
  return new BigNumber(value).toNumber();
};

export const multipliedNumber = (...numbers: any[]) => {
  if (!numbers || !numbers.length) {
    return 0;
  }
  return (
    numbers.reduce((total, currentValue) => {
      const newTotal = new BigNumber(total || 0);
      const newCurrentValue = new BigNumber(currentValue || 0);
      return newTotal.multipliedBy(newCurrentValue).toString();
    }, 1) || 0
  );
};

export const minusNumber = (...numbers: any[]) => {
  if (!numbers || !numbers.length) {
    return 0;
  }
  const [firstNumber, ...restNumber] = numbers;
  return (
    restNumber.reduce((total, currentValue) => {
      const newTotal = new BigNumber(total || 0);
      const newCurrentValue = new BigNumber(currentValue || 0);
      return newTotal.minus(newCurrentValue).toString();
    }, new BigNumber(firstNumber)) || 0
  );
};

export const getLinkImgUrl = (url: string, defaultImg = '') => {
  if (!url) {
    return defaultImg;
  } else if (typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'))) {
    return url;
  } else {
    return `${process.env.NEXT_PUBLIC_DOMAIN}/${url}`;
  }
};

export const getLocation = () => {
  return typeof window !== 'undefined' ? window.location.href : '';
};

export const sortDirection = (order: string) => {
  return find(SORT_TYPE, ['key', order])?.value || '';
};

export const viewTransactionDetail = (value: string, explorerUrl: any) => {
  if (!value) {
    return;
  } else if (value.startsWith('https://') || value.startsWith('http://')) {
    return value;
  } else {
    return `${explorerUrl}/tx/${value}`;
  }
};

export const getViewContractAddressLink = (value: string, explorerUrl: any, isCardanoChain?: boolean) => {
  if (!value) {
    return;
  }
  if (isCardanoChain) {
    return `${explorerUrl}/policy/${value}`;
  }
  return `${explorerUrl}/address/${value}`;
};

export const handleRedirectServerSide = async (store: any, ctx: any) => {
  const { req, resolvedUrl } = ctx || {};
  const { PreferenceSlice: preferenceData } = (await store.getState()) || {};
  const {
    isCloseStore,
    storeInfo: { domain: primaryDomain },
  } = preferenceData || {};

  const host = req?.headers?.host;

  // if (primaryDomain && !(host.includes('.localhost:') && process.env.NEXT_PUBLIC_IS_DEV) && host !== primaryDomain) {
  //   return {
  //     redirect: {
  //       permanent: false,
  //       destination: `${process.env.NEXT_PUBLIC_HTTP_PREFIX}${primaryDomain}${resolvedUrl}`,
  //     },
  //   };
  // }

  if (isCloseStore) {
    console.log('isCloseStore', store?.domain);
    return {
      redirect: {
        permanent: false,
        destination: handleDynamicUrl(store?.domain, WEB_URL.CLOSE),
      },
    };
  }
  return {};
};

export const handleGetPropsServerSide = async (store: any, cookieTheme: string): Promise<any> => {
  const { PreferenceSlice: preferenceData } = (await store.getState()) || {};
  const {
    storeInfo: {
      isUnlockTheme,
      defaultTheme,
      keyGoogleAnalytic,
      keyFacebookPixelID,
      facebookDnsConfig,
      googleTagManager,
      themeColor,
      themeType,
      disabledSwitchMode,
      fontFamily,
      networkType,
    },
  } = preferenceData || {};

  return {
    isUnlockDarkmode: getIsActivated(isUnlockTheme) || null,
    defaultTheme: disabledSwitchMode ? defaultTheme : cookieTheme || defaultTheme || null,
    keyGoogleAnalytic: keyGoogleAnalytic || null,
    keyFacebookPixelID: keyFacebookPixelID || null,
    facebookDnsConfig: facebookDnsConfig || null,
    themeColor: themeColor || null,
    themeType: themeType || null,
    googleTagManager: googleTagManager || null,
    fontFamily: fontFamily || {},
    networkType: networkType || '',
  };
};

export const checkForCloseStore = async (store: any) => {
  const res = await checkCloseStoreApi();

  if (res?.meta?.statusCode === HTTP_RESPONSE.ERROR_CODE_404) {
    store.dispatch(getCloseStoreStatusSuccess(true));
    return true;
  }

  return false;
};
export const getNetworkTypeInfoFromId = (networkType: any) =>
  Object.values(CHAIN_INFO).find((item: any) => item.value.toString() === networkType?.toString());

export const getNetworkKeyByChain = (state: any, prefixKey: string) => {
  const networkType = state.PreferenceSlice?.storeInfo?.networkType;
  const netWorkTypeInfo = getNetworkTypeInfoFromId(networkType);
  if (!netWorkTypeInfo) {
    return null;
  }
  const keyExchangeAddress = `${prefixKey}${netWorkTypeInfo.suffixKey}`;
  return get(state, ['LayoutSlice', 'tokenData', keyExchangeAddress]) || null;
};

export const calcPercentage = (num: any, den: any) => {
  if (!den && num) {
    return num;
  }
  const intNum = Number(num);
  const intDen = Number(den);
  const percentage = Math.round((intNum / intDen) * 100);
  if (0 < percentage && percentage < 1) {
    return 1;
  }
  return percentage;
};

export const getDisplayType = (metaName: any) => {
  const data = Object.values(META_DATA_TYPE).find((item) => item.value === metaName);
  return data?.type;
};

export const getMetaDataList = (metaName: any, attributes: any) => {
  return (
    attributes?.filter(
      (item: any) =>
        item?.display_type === getDisplayType(metaName) ||
        (metaName === META_DATA_TYPE.PROPS.value && !item?.display_type && !item?.max_value) ||
        (metaName === META_DATA_TYPE.LEVELS.value && !item?.display_type && item?.max_value) ||
        (item?.display_type?.startsWith('boost') && metaName === META_DATA_TYPE.BOOSTS.value),
    ) || []
  );
};

export const getBuyNowButtonStyles: any = (isDisabled?: boolean) => {
  const styles = isDisabled
    ? {
        background: 'var(--color_btn_disable) !important',
        color: 'var(--color_btn_text_disable) !important',
        buttonType: 'primary',
        fontSize: 16,
        fontWeight: 'bold',
      }
    : {
        background: 'var(--color_button_main_bg)',
        color: 'white',
        buttonType: 'primary',
        fontSize: 16,
        fontWeight: 'bold',
      };
  return styles;
};

export const checkOnline = () => navigator.onLine;

export const getIsActivated = (feature: number) => {
  return true;

  //TODO: When develop subscription plan feature, enable this back
  // return feature === STAKING_STATUS.ACTIVE || feature === STAKING_STATUS.DEACTIVE_PROCESSING;
};

export const displayTokenPrice = (amount: any, symbol: any) => {
  if (!amount || !symbol) {
    return '';
  }
  const commaNum = formatCommaNumber(amount);
  return `${commaNum} ${symbol}`;
};

export const getElementWidth = (id: any, offset = 0) => {
  let widthOfSelectEle: any;
  if (typeof window !== 'undefined') {
    const selectEle = window?.document?.getElementById(id);
    widthOfSelectEle = selectEle?.offsetWidth && selectEle?.offsetWidth - offset;
  }
  return widthOfSelectEle;
};

export const getContractTokenType = (nftTokenType: string | number) => {
  return nftTokenType.toString() === CHAIN_TYPE_ERC.ERC_1155.VALUE.toString()
    ? CONTRACT_TOKEN_TYPE.ERC_1155
    : CONTRACT_TOKEN_TYPE.ERC_721;
};

export const add0x = (val: string) => `0x${val}`;

export const getReadingTime = (text: any) => {
  const stripText = stripHtml(text);
  const min = Math.round(stripText?.length / 800) || 0;
  if (min >= 0 && min < 1) {
    return 1;
  }
  return min;
};

export const getPrefillBidValue = (preBid: any, stepPrice: any, decimal: any) => {
  const preBidBig = new BigNumber(preBid || 0);
  return (
    new BigNumber(preBidBig)
      .multipliedBy(100 + Number(stepPrice))
      .dividedBy(100)
      .dp(decimal, BigNumber.ROUND_UP)
      .toString() || ''
  );
};

export const getHasHighestBid = (sellOrder: any) => {
  const highestBid = sellOrder?.highestBid;
  return highestBid && highestBid !== '0';
};

export const getBannerByTheme = (url: string, themeType: number) => {
  if (url) {
    return url;
  }
  if (themeType === THEME_TYPE.GAME_THEME) {
    return DefaultBannerCollectionDark;
  }
  return DefaultBannerCollection;
};

export const getImgByTheme = (url: string, themeType: number) => {
  if (url) {
    return url;
  }
  if (themeType === THEME_TYPE.GAME_THEME) {
    return DefaultImgGame;
  }
  return DefaultImg;
};

export const selectFilterOptionPhoneAndRegion = (input: any, option: any) => {
  return option.children?.trim().toLowerCase().indexOf(input?.trim().toLowerCase()) >= 0;
};

export const getPhoneNumberVal = (phoneNumber: string) => {
  if (!phoneNumber) {
    return {
      prefix: null,
      phoneVal: null,
    };
  }
  if (!phoneNumber.startsWith('(')) {
    const [prefix, phoneVal] = phoneNumber.split(' ');
    return {
      prefix,
      phoneVal,
    };
  }
  const matches = phoneNumber.match(/\((.*?)\)/);
  if (matches) {
    const prefix = get(matches, 1);
    return {
      prefix,
      phoneVal: phoneNumber.substring(prefix.length + 3),
      // prefix.length + 3: includes () and space
    };
  }
  return {
    prefix: null,
    phoneVal: null,
  };
};

export const getPhysicalItem = (so: any, nft: any, isAirdrop?: boolean) => {
  const hasPhysicalItem = !!so?.physicalName;
  const { physicalName, physicalImages, skipPhysicalItem, customPhysicalMessage } = so || {};
  const physicalItemInfo = {
    physicalName,
    physicalImages,
    skipPhysicalItem,
    customPhysicalMessage,
  };
  const isShowModalShipping =
    hasPhysicalItem &&
    ((isAirdrop && nft?.eventStatus === AIRDROP_EVENT_STATUS.LIVE) ||
      (!isAirdrop && nft?.status === SELL_ORDER_STATUS.ON_SALE));

  return {
    hasPhysicalItem,
    physicalItemInfo,
    isShowModalShipping,
  };
};

export const getShippingInfo = (hasShowedModalShipping: boolean, shippingData: any) => {
  if (hasShowedModalShipping && !shippingData.agreeToReceive) {
    return { ...shippingData.info, isSkip: true };
  }
  return shippingData.info;
};

export const getShippingData = (sellOrder: any, preInfo: any, newInfo: any) => {
  const { physicalName, physicalImages, physicalDesc, skipPhysicalItem, customPhysicalMessage } = sellOrder || {};
  const infoObj = newInfo ? newInfo : preInfo;
  const {
    email,
    contactEmail,
    phoneNumber,
    city,
    state,
    zipCode,
    streetAddress,
    nationality,
    country: countryCode,
  } = infoObj || {};
  const { dial_code: newPrefix, name: newCountryName } =
    listCountry.find((item: any) => item.code === countryCode) || {};
  const data = {
    physicalName,
    physicalImages,
    physicalDesc,
    email: newInfo ? email : contactEmail,
    streetAddress,
    state,
    city,
    zipCode,
    phone: newInfo ? `(${newPrefix}) ${phoneNumber}` : phoneNumber,
    country: newInfo ? newCountryName : nationality,
    username: preInfo?.username,
    isSkip: false,
    skipPhysicalItem,
    customPhysicalMessage,
  };
  return data;
};

export const checkValueShippingAddressChange = (preVal: any, newVal: any): boolean => {
  const { email, city, country, phoneNumber, state, streetAddress, zipCode } = preVal || {};
  const {
    email: newEmail,
    city: newCity,
    country: newCountry,
    phoneNumber: newPhoneNumber,
    state: newState,
    streetAddress: newStreetAddress,
    zipCode: newZipCode,
  } = newVal || {};

  const prevShippingAddress = {
    email,
    city,
    country,
    phoneNumber,
    state,
    streetAddress,
    zipCode,
  };
  const newShippingAddress = {
    email: newEmail,
    city: newCity,
    country: newCountry,
    phoneNumber: newPhoneNumber,
    state: newState,
    streetAddress: newStreetAddress,
    zipCode: newZipCode,
  };

  return JSON.stringify(prevShippingAddress) !== JSON.stringify(newShippingAddress);
};

export const checkIsPolygonChain = (chainId: any) => {
  return (
    chainId.toString() === CHAIN_INFO.POLYGON_TESTNET.valueString ||
    chainId.toString() === CHAIN_INFO.POLYGON.valueString
  );
};

export const getFullStoreDomain = (domain: any) => {
  return `${process.env.NEXT_PUBLIC_HTTP_PREFIX}${domain}`;
};

export const getIsInIframe = () => {
  let documentReferer = document.referrer || '';
  documentReferer = documentReferer.substr(0, documentReferer.length - 1);
  const parentLocation = window.location?.origin;
  // console.log('parentLocation', parentLocation);
  // console.log('documentReferer', documentReferer);
  // return documentReferer && documentReferer !== parentLocation;
  return documentReferer ? true : false;
};

export const checkHasData = (data: any) => {
  return data === 0 || !!data;
};

export const checkIsMobile = () => {
  let isMobile = false;

  if (typeof window !== 'undefined') {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      isMobile = true;
    }
  }
  return isMobile;
};

export const debounceSubmit = (cb: any) =>
  debounce(() => {
    cb();
  }, 500);

export const convertDecToHex = (dec: any) => {
  if (!dec) {
    return '';
  }
  return new BigNumber(dec, 10).toString(16);
};

export const openInNewTab = (href: string) => {
  window.open(href, '_blank', 'noreferrer');
};

export const getCountdownItemVal = (val: number) => (val < 100 ? ('0' + val).slice(-2) : val);

export const checkIsRejectedByUser = (e: any) => {
  const code = e?.code;
  return [ERROR_METAMASK.CANCEL_METAMASK, ERROR_METAMASK.REJECTED].includes(code);
};

export const getTotalHour = (days: any, hours: any) => {
  return parseInt(days || 0) * 24 + parseInt(hours || 0);
};

export const getMsFromTimeStamp = (val: any) => {
  // Valid Range [01-Jan-1971 (A), 01-Jan-2971 (B)]
  // Timestamp(ms) at B = Timestamp(ms) at A * 1000;
  // Suppose val is second
  // If convert val to milliseconds and this time is same or before B => Valid.
  const ms = val * 1000;
  const extremaDate = moment.utc('29710101', 'YYYYMMDD');
  const isValid = moment(ms).isSameOrBefore(extremaDate);
  return isValid ? ms : val;
};

export const formatEmail = (email: string) => {
  if (!email?.includes('@')) {
    return email;
  }
  // Tách phần tên và phần domain bằng cách sử dụng ký tự '@'
  const [name, domain] = email.split('@');

  // Tính toán độ dài của phần tên và chia thành 2 phần
  const nameLength = name.length;
  const midIndex = Math.ceil(nameLength / 2);

  // Cụm đầu tiên: giữ lại 2 ký tự đầu
  const firstPart = name.slice(0, midIndex).slice(0, 2);

  // Cụm thứ hai: giữ lại 1 ký tự đầu
  const secondPart = name.slice(midIndex).slice(0, 1);

  // Ghép lại phần tên đã xử lý với các dấu "..."
  const obfuscatedName = `${firstPart}...${secondPart}...`;

  // Xử lý phần domain: giữ lại 2 ký tự đầu và 3 ký tự cuối
  const obfuscatedDomain = `${domain.slice(0, 2)}...${domain.slice(-3)}`;

  // Ghép phần tên đã xử lý và phần domain đã xử lý lại với nhau
  const obfuscatedEmail = `${obfuscatedName}@${obfuscatedDomain}`;

  return obfuscatedEmail;
};

export const checkCustomTheme = (asPath: any) => {
  if (asPath?.includes(process.env.NEXT_PUBLIC_STORE_DOMAIN_CUSTOM_THEME)) {
    return true;
  } else {
    return false;
  }
  // return store?.domain == process.env.NEXT_PUBLIC_STORE_DOMAIN_CUSTOM_THEME;
};

export const checkMkpTheme = (asPath: any) => {
  if (asPath?.includes(process.env.NEXT_PUBLIC_STORE_DOMAIN_NEW_THEME)) {
    return true;
  } else {
    return false;
  }
  // return store?.domain == process.env.NEXT_PUBLIC_STORE_DOMAIN_CUSTOM_THEME;
};
