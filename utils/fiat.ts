import { OFFER_MODE } from '@common//constant';
import BigNumber from 'bignumber.js';
import { get } from 'lodash';
import { signSmartContractData } from '@wert-io/widget-sc-signer';
import { ethers } from 'ethers';

import {
  calculateDiscountPrice,
  convertPrice,
  convertTokenIdToHex,
  getContractTokenType,
  minusNumber,
  multipliedNumber,
} from 'utils';
import { getRequestType } from './biconomy';

type BuyNowParams = {
  data: any;
  buyNowApiData: any;
  tokenAddress: any;
  price: any;
  amount: any;
  account: any;
  chainId?: any;
  isFiat?: boolean;
  isGasless?: boolean;
};

export const getBuyNowData = (params: BuyNowParams) => {
  const { data, buyNowApiData, tokenAddress, price, amount, account, isFiat, isGasless } = params || {};
  const nftTokenType = data?.type || '';
  const { sellOrder } = data || {};
  const { _id: internalTxId, metadata, fee: partnerFee, partnerType } = buyNowApiData || {};
  const {
    signPurchaseAdmin: signBuyAdmin,
    walletAdmin,
    signSaleOrderAdmin,
    signPayoutGroupAdmin,
    payoutStoreAddress: storePayoutAddress,
  } = metadata || {};
  const tokenId = convertTokenIdToHex(data.tokenId);
  const quantity = data.numberOfCopies.toString();
  const saleOrderSupply = sellOrder.saleQuantity.toString();
  const nftCreator = sellOrder.metadata.creator;
  const enableMakeOffer = sellOrder.offerMode ? OFFER_MODE[1] : OFFER_MODE[0];
  const storeFeeRatio = (buyNowApiData.storeFee || 0) * 100;
  const collectionAddress = data?.collection?.contractAddress;
  const listPayee = buyNowApiData.listPayee || [];
  const payoutAddress = listPayee.map((item: any) => item.walletAddress);
  const payoutRatios = listPayee.map((item: any) => new BigNumber(item.payeeRate).multipliedBy(100).toNumber());
  const contractTokenType = getContractTokenType(nftTokenType);

  /**
   * @dev To handle the logic of buy request
   * @param _data (0) token ID, (1) quantity, (2) sellOrderSupply, (3) sellOrderPrice, (4) enableMakeOffer, (5) buyingAmount, (6) tokenType, (7) partnerType, (8) partnerFee, [9] transactionType,
   * (10) storeFeeRatio, (11-...)
   * @param _addr (0) creator == artist, (1) tokenAddress, (2) collectionAddress, (3) signer, (4) storeAddress, (5) receiver, (6-...) payoutAddress
   * @param _strs (0) internalTxId
   * @param _signatures (0) nftBuyRequestSignature, (1) sellOrderSignature, (2) payoutSignature
   */
  const signatures = [signBuyAdmin, signSaleOrderAdmin, signPayoutGroupAdmin];
  const strs = [internalTxId];
  const partnerServiceFee = multipliedNumber(partnerFee, 100);
  const dataTmp = [
    tokenId,
    quantity,
    saleOrderSupply,
    price,
    enableMakeOffer,
    amount,
    contractTokenType,
    partnerType,
    partnerServiceFee,
    getRequestType(isFiat, isGasless),
    storeFeeRatio,
    ...payoutRatios,
  ];
  const addr = [
    nftCreator,
    tokenAddress,
    collectionAddress,
    walletAdmin,
    storePayoutAddress,
    account,
    ...payoutAddress,
  ];

  return [dataTmp, addr, strs, signatures];
};

export const getPriceAndPriceUnconverted = (sellOrder: any, dataForm: any, coinDecimal: any) => {
  const { discountCode, discountPercent } = dataForm || {};
  let price = '';
  let priceUnconverted = '';

  if (discountCode) {
    const discountPrice = calculateDiscountPrice(sellOrder.price, discountPercent);

    priceUnconverted = discountPrice;
    price = convertPrice(discountPrice, coinDecimal);
  } else {
    priceUnconverted = sellOrder.price;
    price = convertPrice(sellOrder.price, coinDecimal);
  }
  return { price, priceUnconverted };
};

export const calculatePriceDetail = (quantity: any, unitPrice: any, discountPercent: any) => {
  const subTotal = multipliedNumber(quantity, unitPrice);
  const discountPrice = multipliedNumber(subTotal, discountPercent / 100);
  const youWillPay = minusNumber(subTotal, discountPrice);
  return {
    subTotal,
    discountPrice,
    youWillPay,
  };
};

export const calculateWertPriceDetail = (
  quantity: any,
  unitPrice: any,
  discountPercent: any,
  rate?: any,
  blockchainFee?: any,
  providerPercentageFee?: any,
) => {
  const fiatPrice = multipliedNumber(unitPrice, rate);
  const { subTotal, discountPrice, youWillPay } = calculatePriceDetail(quantity, fiatPrice, discountPercent);
  const total = new BigNumber(youWillPay).plus(new BigNumber(blockchainFee)).toString();
  const providerFee = new BigNumber(multipliedNumber(total, providerPercentageFee)).dp(2).toString();
  const fiatWillPayBig = new BigNumber(multipliedNumber(total, providerPercentageFee + 1)).dp(2);
  const fiatWillPay = fiatWillPayBig.toString();

  return {
    fiatSubTotal: subTotal,
    fiatDiscount: new BigNumber(discountPrice).dp(2).toString(),
    fiatWillPay,
    fiatWillPayBig,
    providerFee,
  };
};

export const getSignedData = (data: any) => {
  const { dataBuyNow, dataBuyResell, receiver, nftifyExchangeAddress, cost, internalTxId } = data || {};
  let ABI;
  let res;

  if (dataBuyResell) {
    ABI = ['function sellNowNative(uint256[], address[], string[], bytes[])'];
    const iface = new ethers.utils.Interface(ABI);
    res = iface.encodeFunctionData('sellNowNative', dataBuyResell);
  } else {
    ABI = ['function buyNowNative(uint256[], address[], string[], bytes[])'];
    const iface = new ethers.utils.Interface(ABI);
    res = iface.encodeFunctionData('buyNowNative', dataBuyNow);
  }

  const signedData = signSmartContractData(
    {
      address: receiver,
      commodity: 'MATIC',
      commodity_amount: cost,
      pk_id: process.env.NEXT_PUBLIC_WERT_PUBLIC_KEY || '',
      sc_address: nftifyExchangeAddress,
      sc_id: internalTxId, // must be unique for any request
      sc_input_data: res,
    },
    process.env.NEXT_PUBLIC_WERT_PRIVATE_KEY || '',
  );
  return { signedData, encodeFunctionData: res };
};

export const getWertWidgetData = (isDarkMode: boolean, data: any) => {
  const options = {
    partner_id: process.env.NEXT_PUBLIC_WERT_PARTNER_ID,
    container_id: 'wert-widget',
    origin: process.env.NEXT_PUBLIC_WERT_ORIGIN_URL,
    theme: isDarkMode ? 'dark' : 'light',
    width: 900,
    height: 1000,
    click_id: data?.internalTxId,
  };
  const { signedData } = getSignedData(data);
  return { ...signedData, ...options };
};

export const getBuyResellData = ({
  nft,
  dataTmpPurchaseResell,
  nftResellOrder,
  coinDecimal,
  amount,
  tokenAddress,
  currentAccount,
  isFiat,
  isGasless,
}: {
  nft: any;
  dataTmpPurchaseResell: any;
  nftResellOrder: any;
  coinDecimal: any;
  amount: any;
  tokenAddress: any;
  currentAccount: any;
  isFiat?: any;
  isGasless?: any;
  chainId?: any;
}) => {
  const { _id: internalTxID, metadata, fee: partnerFee, partnerType, payoutWallet } = dataTmpPurchaseResell || {};
  const { type, tokenId, royaltyFee } = nft;
  const {
    signAdmin: signResellAdmin,
    walletAdmin,
    signResellOrderAdmin,
    signPayoutGroupAdmin,
    payoutStoreAddress: storePayoutAddress,
  } = metadata || {};
  const tokenIdConverted = convertTokenIdToHex(tokenId);
  const saleOrderSupply = nftResellOrder.saleQuantity?.toString();
  const price = convertPrice(nftResellOrder.price, coinDecimal);
  const royaltyRatio = (royaltyFee || 0) * 100;
  const collectionAddress = nft.collection?.contractAddress;
  const seller = nftResellOrder.metadata?.seller;
  const collectionCreator = get(nft, 'collection.creator');
  const contractTokenType = getContractTokenType(type);
  const storeFeeRatio = (nftResellOrder.storeFee || 0) * 100;
  const partnerServiceFee = multipliedNumber(partnerFee, 100);

  /**
   * @dev To handle the logic of sell request
   * @param _data (0) token ID, (1) royaltyRatio, (2) sellOrderSupply, (3) sellOrderPrice, (4) enableMakeOffer, (5) amount, (6) tokenType, (7) partnerType, (8) partnerFee, (9) storeFeeRatio, (10-...) payoutRatios
   * @param _addr (0) creator == artist, (1) contractAddress, (2) tokenAddress, (3) seller, (4) signer, (5) storeAddress, (6) receiver, (7-...) payoutAddress
   * @param _strs (0) internalTxId
   * @param _signatures (0) NftResellSignature, (1) sellOrderSignature, (2) payoutSignature
   */

  const data = [
    tokenIdConverted,
    royaltyRatio,
    saleOrderSupply,
    price,
    OFFER_MODE[0],
    amount,
    contractTokenType,
    partnerType,
    partnerServiceFee,
    getRequestType(isFiat, isGasless),
    storeFeeRatio,
  ];
  const addr = [
    payoutWallet || collectionCreator,
    collectionAddress,
    tokenAddress,
    seller,
    walletAdmin,
    storePayoutAddress,
    currentAccount,
  ];
  const strs = [internalTxID];
  const signatures = [signResellAdmin, signResellOrderAdmin, signPayoutGroupAdmin];
  return [data, addr, strs, signatures];
};
