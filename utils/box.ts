import { PURCHASE_TYPE } from '@common//constant/box';

export const getBoxCountdownItemVal = (val: number) => (val < 100 ? ('0' + val).slice(-2) : val);

export const getPurchaseType = (isBox?: boolean) => (isBox ? PURCHASE_TYPE.BOX : PURCHASE_TYPE.NFT);
