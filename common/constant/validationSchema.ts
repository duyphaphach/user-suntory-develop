import { object, number, string } from 'yup';
import { ethers } from 'ethers';
import { TFunction } from 'next-i18next';
import { PHONE_REGEX, USERNAME_REGEX } from '.';
import { MAX_REVEAL_BOX_AMOUNT } from './box';
import { MIN_RESELL_VALUE } from './cardano';

export const createTransferSchema = ({ t, maxQuantity, account }: { t: any; maxQuantity: number; account: any }) =>
  object({
    quantity: number()
      .nullable()
      .required(t('message.required', { fieldName: t('resell.onSaleQuantityLabel') }))
      .positive(t('message.E20'))
      .max(maxQuantity, t('message.E42', { value: maxQuantity })),
    walletAddress: string()
      .trim()
      .nullable()
      .required(t('message.required', { fieldName: t('nft_detail.column_wallet_address') }))
      .test('isNotCurrentWalletAddress', t('message.E81'), function (value: any) {
        if (value?.toLowerCase() === account?.toLowerCase()) return false;
        return true;
      })
      .test('testWalletAddress', t('message.E8', { fieldName: t('common.walletAddress') }), (value: any) => {
        return ethers.utils.isAddress(value || '');
      }),
  });

export const profileSchema = (t: TFunction) =>
  object({
    email: string()
      .nullable()
      .trim()
      .email(t('message.E1'))
      .required(t('message.required', { fieldName: t('my_account.text_email') })),
    username: string().nullable().trim().matches(USERNAME_REGEX, t('message.E44')).min(4, t('message.E21')),
    country: string().required(t('message.E95')).nullable(),
    phoneNumber: string()
      .trim()
      .required(t('message.required', { fieldName: t('common.phoneNumber') }))
      .matches(PHONE_REGEX, t('message.E14'))
      .nullable(),
    city: string()
      .trim()
      .required(t('message.required', { fieldName: t('common.city') })),
    state: string()
      .trim()
      .required(t('message.required', { fieldName: t('common.state') })),
    zipCode: string().required(t('message.required', { fieldName: t('common.zipCode') })),
    streetAddress: string()
      .trim()
      .required(t('message.required', { fieldName: t('common.streetAddress') })),
  });

export const profileSchemaCardano = (t: TFunction) =>
  object({
    username: string().nullable().trim().matches(USERNAME_REGEX, t('message.E44')).min(4, t('message.E21')),
  });

export const subscribeEmailSchema = (t: TFunction) =>
  object({
    email: string()
      .nullable()
      .trim()
      .email(t('message.E1'))
      .required(t('message.required', { fieldName: t('my_account.text_email') })),
  });

export const revealBoxSchema = (t: TFunction, maxQuantity: any, chainName: any) =>
  object({
    total: number()
      .required(t('message.required', { fieldName: t('box.boxQuantity') }))
      .max(maxQuantity, t('message.E73'))
      .test('exceedLimit', t('message.E128', { chainName, amount: MAX_REVEAL_BOX_AMOUNT }), (val: any) => {
        return val <= MAX_REVEAL_BOX_AMOUNT;
      }),
  });

export const claimAirdropSchema = (t: TFunction, maxClaim: any) =>
  object({
    quantity: number()
      .required(t('message.required', { fieldName: t('nft_detail.quantity') }))
      .min(1, t('message.E20'))
      .max(maxClaim, t('message.E131', { amount: maxClaim })),
  });

export const getResellSchema = (t: any, maxQuantity: number) => {
  return object({
    quantity: number()
      .nullable()
      .required(t('message.required', { fieldName: t('resell.onSaleQuantityLabel') }))
      .positive(t('message.E20'))
      .max(maxQuantity, t('message.E37', { value: maxQuantity })),
    price: number()
      .nullable()
      .positive(t('message.E20'))
      .required(t('message.required', { fieldName: t('resell.instancePriceLabel') })),
  });
};

export const getResellCardanoSchema = (t: any, maxQuantity: number) => {
  return object({
    quantity: number()
      .nullable()
      .required(t('message.required', { fieldName: t('sellOrderDetail.onSaleQuantity') }))
      .positive(t('message.E20'))
      .max(maxQuantity, t('message.E37', { value: maxQuantity })),
    price: number()
      .nullable()
      .positive(t('message.E20'))
      .min(MIN_RESELL_VALUE, t('message.E145'))
      .required(t('message.required', { fieldName: t('resell.instancePriceLabel') })),
  });
};
