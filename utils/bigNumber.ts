import BigNumber from 'bignumber.js';

BigNumber.config({
  EXPONENTIAL_AT: 100,
});

export const convertVirtualMoneyToDollar = (val: number | string, rate = 0) => {
  if (!rate) {
    return 0;
  }
  const valBig = new BigNumber(val || 0);
  const rateBig = new BigNumber(rate || 0);
  return valBig.multipliedBy(rateBig).toString();
};

export const calReceiveMoney = (price: any, fee: any, royaltyFee: any) => {
  const priceBig = new BigNumber(price || 0);
  const feeBig = new BigNumber(fee || 0);
  const royaltyFeeBig = new BigNumber(royaltyFee || 0);
  if (!royaltyFee) {
    return priceBig.multipliedBy(new BigNumber(100).minus(feeBig)).dividedBy(100).toString();
  }
  return priceBig.multipliedBy(new BigNumber(100).minus(feeBig).minus(royaltyFeeBig)).dividedBy(100).toString();
};

export const multipliedByBig = (num1: any, num2: any, decimalScale?: any) => {
  const num1Big = new BigNumber(num1 || 0);
  const num2Big = new BigNumber(num2 || 0);
  if (decimalScale) {
    return num1Big.multipliedBy(num2Big).toFixed(decimalScale).toString();
  }
  return num1Big.multipliedBy(num2Big).toString();
};
