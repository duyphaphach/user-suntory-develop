export const CHAIN_SUPPORT_FIAT = ['80002', '137'];

export const PAYMENT_TYPE = {
  CRYPTO: 1,
  FIAT: 2,
};

export const getPaymentTypeText = (t: any) => ({
  [PAYMENT_TYPE.CRYPTO]: t('fiat.crypto'),
  [PAYMENT_TYPE.FIAT]: t('fiat.fiat'),
});

export const MINIMUM_FIAT_PAYMENT = 7;
export const CROSSMINT_NATIVE_TOKEN_PROJECT_ID = process.env.NEXT_PUBLIC_CROSSMINT_NATIVE_TOKEN_PROJECT_ID || '';
export const CROSSMINT_TOKEN_PROJECT_ID = process.env.NEXT_PUBLIC_CROSSMINT_TOKEN_PROJECT_ID || '';

export const CROSSMINT_NATIVE_TOKEN_COLLECTION_ID = process.env.NEXT_PUBLIC_CROSSMINT_NATIVE_TOKEN_COLLECTION_ID || '';
export const CROSSMINT_TOKEN_COLLECTION_ID = process.env.NEXT_PUBLIC_CROSSMINT_TOKEN_COLLECTION_ID || '';
