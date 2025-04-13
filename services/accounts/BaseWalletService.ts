import { i18n } from 'next-i18next';
import { formatUnits } from '@ethersproject/units';
import { ethers } from 'ethers';

import {
  BUY_STEP,
  CANCEL_CONTRACT_TYPE,
  CANCEL_OFFER_STATUS,
  CHAIN_INFO,
  CHAIN_TYPE_ERC,
  CONTRACT_PROCESS_STATUS,
  ERROR_CONTROLLER_INVALID,
  ERROR_METAMASK,
  FINISH_STATUS,
  INIT_UNIT_256,
  OFFER_MODE,
  SELL_ORDER_STORE_STATUS,
  STEP_CANCEL_RESELL,
  TYPE_CHECK_CURRECY,
  TYPE_OF_ANT_DESIGN,
} from '@common//constant';
import NftifyJSON from 'common/abi/nftifyExchange.json';
import TokenJSON from 'common/abi/token.json';
import NFTBalanceJSON from 'common/abi/getNFTBalance.json';
import NFT721BalanceJSON from 'common/abi/getNFT721Balance.json';
import Nftify721CollectionAbi from 'common/abi/nftify721CollectionAbi.json';
import Nftify1155CollectionAbi from 'common/abi/nftify1155CollectionAbi.json';

import {
  add0x,
  calculateCost,
  calculateDiscountPrice,
  checkIsRejectedByUser,
  checkTypeBid,
  checkTypeBuyNow,
  convertEToNumber,
  convertPrice,
  convertTokenIdToHex,
  getContractTokenType,
  getCurrentTime,
  greaterThanOrEqualTo,
} from 'utils';
import showMessage from 'components/Message';
import { getContract, isNativeToken } from 'utils/helpers';
import { setApproveStatus } from 'redux/home/slice';
import { isEmpty } from 'lodash';
import { SELL_ORDER_TYPE } from '@common//constant/auction';
import BigNumber from 'bignumber.js';
import { getBuyNowData, getBuyResellData, getPriceAndPriceUnconverted } from 'utils/fiat';
import {
  approveCurrencyBiconomy,
  buyFromResellBiconomy,
  buyNowBiconomy,
  cancelOfferBiconomy,
  cancelResellOrderBiconomy,
  checkUseBiconomy,
  approveTokenColBiconomy,
  transferNftBiconomy,
  openBoxBiconomy,
  showErrorBico,
  claimAirdropBiconomy,
} from 'utils/biconomy';
import { logDataDev } from 'utils/logs';
import { COLLECTION_BICO_INTERFACE_ID } from '@common//constant/biconomy';
import { ClaimNftProps, OpenBoxProps } from './type';
import moment from 'moment';

BigNumber.config({
  EXPONENTIAL_AT: 100,
});

export default class BaseWalletService {
  initUnit256: any;

  constructor(props: any) {
    this.initUnit256 = INIT_UNIT_256;
  }

  /**
   * _get SoldQuantity
   * @returns soldQuantity
   */
  _getSoldQuantityBySaleOrder = async (library: any, nftifyExchangeAddress: string, signature: string) => {
    let soldQuantity;
    try {
      const nftifyInst = getContract(nftifyExchangeAddress, NftifyJSON.abi, library);
      soldQuantity = await nftifyInst.getSoldQuantityBySaleOrder(signature);
      return soldQuantity;
    } catch (e) {
      return -1;
    }
  };

  /**
   * _get overrides params to pass native token into contract function
   * @returns overrides
   */
  _getOverridesParams = (price: any) => {
    return {
      value: ethers.utils.parseEther(price.toString()),
    };
  };

  /**
   * get Balance
   * @returns balance
   */
  getBalance = async (library: any, tokenAddresses: any, addressWallet: string, currencyDecimal?: number) => {
    try {
      if (addressWallet) {
        let tokenInst, balance, balanceFlat, decimals;
        if (isNativeToken(tokenAddresses)) {
          balance = await library?.getBalance(addressWallet);
          balanceFlat = formatUnits(balance, 'wei');
          decimals = currencyDecimal;
        } else {
          tokenInst = getContract(tokenAddresses, TokenJSON.output.abi, library, addressWallet);
          balance = await tokenInst.balanceOf(addressWallet);
          balanceFlat = formatUnits(balance, 'wei');
          decimals = await tokenInst.decimals();
        }

        return {
          balance: convertEToNumber(balanceFlat, decimals),
        };
      }

      return {
        balance: 0,
      };
    } catch (e) {
      return {
        balance: 0,
      };
    }
  };
  // Todo: Update
  /**
   * cancel Offer
   */
  cancelOffer = async (
    library: any,
    data: any,
    receiver: any,
    nftifyExchangeAddress: string,
    callback: any,
    coinDecimal: number,
    chainId: string,
    bcData: string,
    bicoMetaAddress: string,
  ) => {
    const { _id: offerId } = data;
    const metadata = data.metadata || {};
    const { signMakeOfferAdmin, walletAdmin } = metadata;
    const nftify = data.nftify[0] || {};
    const sellOrder = data.sellOrder[0];
    const tokenId = convertTokenIdToHex(nftify.tokenId);
    const amount = data.quantity.toString();
    const pricePerItem = convertPrice(data.price, coinDecimal);
    const listingTime = data.metadata.listingTime.toString();
    const expirationTime = data.metadata.expirationTime.toString();
    const makeOfferSalt = data.metadata.makeOfferSalt.toString();
    const saleOrderSalt = sellOrder.metadata.saleOrderSalt;
    const contractAddress = nftifyExchangeAddress;

    const params = {
      tokenID: tokenId,
      amount,
      pricePerItem,
      listingTime,
      expirationTime,
      salt: makeOfferSalt,
      saleOrderSalt,
      reciever: receiver,
      contractAddress,
      type: 0,
      txId: '',
      blockNumber: 0,
      chainId: '',
      gasPrice: 0,
    };

    const nftifyInst = getContract(nftifyExchangeAddress, NftifyJSON.abi, library, receiver);

    // data: makeOfferID(0), type(1)
    const dataContract = [add0x(offerId), CANCEL_CONTRACT_TYPE.CANCEL_OFFER];

    // addr polygon: @param addr (0) signer, (1) offer maker
    const addr = [walletAdmin, receiver];
    // strs: internalTxID(0)
    const strs = [offerId];
    // signatures: makeOfferSignature(0)
    const signatures = [signMakeOfferAdmin];
    const dataCancel = [dataContract, addr, strs, signatures];
    const useBiconomy = checkUseBiconomy(bcData);
    const callbackProcessing = (txId: string, fromBico?: boolean) => {
      callback(CANCEL_OFFER_STATUS.PROGRESS, txId, params, offerId, fromBico);
    };
    const callbackSuccess = () => {
      callback(CANCEL_OFFER_STATUS.SUCCESS);
    };
    const callbackError = () => {
      callback(CANCEL_OFFER_STATUS.ERROR);
    };
    try {
      if (useBiconomy) {
        await cancelOfferBiconomy({
          library,
          account: receiver,
          dataCancel,
          chainId,
          nftifyExchangeAddress,
          price: pricePerItem,
          tokenID: tokenId,
          amount,
          bcData,
          bicoMetaAddress,
          nftTokenType: nftify?.type,
          collectionAddress: nftify?.contractAddress,
          callbackProcessing,
          callbackSuccess,
          callbackError,
        });
      } else {
        const res = await nftifyInst.cancelOffer(...dataCancel);
        callbackProcessing(res.hash);
        const receipt = await library.waitForTransaction(res.hash);
        if (receipt.status) {
          callbackSuccess();
        } else {
          callbackError();
        }
      }
    } catch (e: any) {
      console.log('catch=', e);
      showErrorBico(e);

      if (checkIsRejectedByUser(e)) {
        callback(CANCEL_OFFER_STATUS.USER_REJECT);
      } else {
        callbackError();
      }
    }
  };
  /**
   *
   * @param data
   * @param nftifyExchangeAddress
   * @param tokenAddress
   * @param receiver
   * @param dataForm
   * @param callback
   * @param internalTxId
   */
  buyNow = async (
    library: any,
    data: any,
    nftifyExchangeAddress: string,
    tokenAddress: string,
    receiver: string,
    dataForm: any,
    type: string,
    callback: any,
    coinDecimal: number,
    buyNowApiData: any,
    storePayoutAddress: string,
    chainId: string,
    bcData: string,
    bicoMetaAddress: string,
  ) => {
    if (checkTypeBuyNow(type)) {
      callback(BUY_STEP.APPROVE);
    }
    const { sellOrder } = data || {};
    const { _id: internalTxId } = buyNowApiData || {};
    const listingTime = getCurrentTime();
    const tokenId = convertTokenIdToHex(data.tokenId);
    const { amount } = dataForm || {};
    const { price, priceUnconverted } = getPriceAndPriceUnconverted(sellOrder, dataForm, coinDecimal);

    const saleOrderSalt = sellOrder.metadata.saleOrderSalt;
    const saltBuyNow = listingTime;
    const contractAddress = nftifyExchangeAddress;

    const dataParams = {
      tokenID: tokenId,
      amount,
      salt: saltBuyNow,
      saleOrderSalt,
      reciever: receiver,
      contractAddress,
      type: 0,
      txId: '',
      chainId: '',
      exchangeRate: 0,
    };

    const nftifyInst = getContract(nftifyExchangeAddress, NftifyJSON.abi, library, receiver);
    let res;
    if (data) {
      const callbackProcessing = (txId: string) => callback(BUY_STEP.COMPLETE, txId, dataParams, internalTxId);
      const callbackSuccess = () => callback(BUY_STEP.FINISH);
      const callbackError = () => callback(BUY_STEP.TRANSACTION_ERROR);
      try {
        const useBiconomy = checkUseBiconomy(bcData);
        console.log('🚀 ~ BaseWalletService ~ useBiconomy:', useBiconomy);
        const dataBuyNow = getBuyNowData({
          data,
          buyNowApiData,
          tokenAddress,
          price,
          amount,
          account: receiver,
          chainId,
          isGasless: useBiconomy,
        });
        logDataDev('dataBuyNow', dataBuyNow);

        if (useBiconomy && !isNativeToken(tokenAddress)) {
          const nftCreator = sellOrder?.metadata?.creator;
          const collectionAddress = data?.collection?.contractAddress;
          const nftTokenType = data?.type || '';
          await buyNowBiconomy({
            library,
            account: receiver,
            nftifyExchangeAddress,
            dataBuyNow,
            chainId,
            tokenID: tokenId,
            tokenAddress,
            price,
            amount: amount,
            bcData,
            nftCreator,
            bicoMetaAddress,
            collectionAddress,
            nftTokenType,
            callbackProcessing,
            callbackSuccess,
            callbackError,
          });
        } else {
          const overrides = this._getOverridesParams(calculateCost(amount, priceUnconverted).toString());
          if (isNativeToken(tokenAddress)) {
            res = await nftifyInst.buyNowNative(...dataBuyNow, overrides);
          } else {
            res = await nftifyInst.buyNowNative(...dataBuyNow);
          }
          callbackProcessing(res.hash);
          const receipt = await library.waitForTransaction(res.hash);
          if (receipt.status) {
            callbackSuccess();
          } else {
            callbackError();
          }
        }
      } catch (e: any) {
        console.log('catch=', e);
        callback(BUY_STEP.BUY_NOW_ERROR, '', '', internalTxId);
        if (
          (e?.message || '').includes(ERROR_CONTROLLER_INVALID) || // ether
          (e?.data?.message || '').includes(ERROR_CONTROLLER_INVALID) // message in bsc
        ) {
          // hard code here to check case change controller in contract
          showMessage(TYPE_OF_ANT_DESIGN.ERROR, i18n?.t('message.E92'));
        }
        showErrorBico(e);
      }
    }
  };

  buyNowFromResell = async ({
    nft,
    nftExchangeAddress,
    library,
    currentAccount,
    nftResellOrder,
    coinDecimal,
    dataForm,
    tokenAddress,
    callback,
    dataTmpPurchaseResell,
    storePayoutAddress,
    chainId,
    bcData,
    bicoMetaAddress,
  }: {
    nft: any;
    nftExchangeAddress: string;
    library: any;
    currentAccount: string;
    nftResellOrder: any;
    coinDecimal: any;
    dataForm: any;
    tokenAddress: string;
    callback: any;
    dataTmpPurchaseResell: any;
    storePayoutAddress: string;
    chainId?: any;
    bcData: string;
    bicoMetaAddress: string;
  }) => {
    if (!nft) {
      return;
    }
    const { _id: internalTxID } = dataTmpPurchaseResell || {};
    try {
      const amount = dataForm.quantity;
      const contractInst = getContract(nftExchangeAddress, NftifyJSON.abi, library, currentAccount);

      let res;
      const useBiconomy = checkUseBiconomy(bcData);
      const sellData = getBuyResellData({
        nft,
        dataTmpPurchaseResell,
        nftResellOrder,
        coinDecimal,
        amount,
        tokenAddress,
        currentAccount,
        isGasless: useBiconomy,
      });
      logDataDev('sellData', sellData);

      const callbackProcessing = (txId: string) => callback(BUY_STEP.BUY_RESELL_PROCESSING, txId, '', internalTxID);
      const callbackSuccess = () => callback(BUY_STEP.BUY_RESELL_SUCCESS);
      const callbackError = () => {
        showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E65');
        callback(BUY_STEP.BUY_RESELL_FAIL, '', '', internalTxID);
      };
      if (useBiconomy && !isNativeToken(tokenAddress)) {
        const seller = nftResellOrder?.metadata?.seller;
        const collectionAddress = nft?.collection?.contractAddress;
        const nftTokenType = nft?.type || '';
        const price = convertPrice(nftResellOrder.price, coinDecimal);
        await buyFromResellBiconomy({
          library,
          account: currentAccount,
          nftifyExchangeAddress: nftExchangeAddress,
          dataBuyResell: sellData,
          chainId,
          tokenID: convertTokenIdToHex(nft?.tokenId),
          tokenAddress,
          price,
          amount: amount,
          bcData,
          seller,
          bicoMetaAddress,
          collectionAddress,
          nftTokenType,
          callbackProcessing,
          callbackSuccess,
          callbackError,
        });
      } else {
        const overrides = this._getOverridesParams(calculateCost(amount, nftResellOrder.price).toString());
        if (isNativeToken(tokenAddress)) {
          res = await contractInst.sellNowNative(...sellData, overrides);
        } else {
          res = await contractInst.sellNowNative(...sellData);
        }

        const txId = res.hash;
        callbackProcessing(txId);
        const receipt = await library.waitForTransaction(txId);
        if (receipt.status) {
          callbackSuccess();
        } else {
          callbackError();
        }
      }
    } catch (e: any) {
      console.log(`e`, e);
      if (!checkIsRejectedByUser(e)) {
        // denine not from metamask
        showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E65');
      }
      showErrorBico(e);

      callback(BUY_STEP.BUY_RESELL_FAIL, '', '', internalTxID);
    }
  };
  /**
   * get status check currency
   * @param library
   * @param addressOwner
   * @param dataForm
   * @param nftifyExchangeAddress
   * @param tokenAddress
   * @returns
   */
  getStatusCheckCurrencyAllowance = async (
    library: any,
    addressOwner: string,
    nftifyExchangeAddress: string,
    tokenAddress: string,
    youWillPay?: any,
    coinDecimal?: any,
  ) => {
    console.log('🚀 ~ BaseWalletService ~ youWillPay:', youWillPay);
    try {
      const tokenInst = getContract(tokenAddress, TokenJSON.output.abi, library, addressOwner);
      const allowance = await tokenInst.allowance(addressOwner, nftifyExchangeAddress);
      const formatAllowance = +formatUnits(allowance, 'wei');
      const allowanceBalance = new BigNumber(formatAllowance).dividedBy(new BigNumber(Math.pow(10, coinDecimal)));
      console.log('🚀 ~ BaseWalletService ~ allowanceBalance:', allowanceBalance?.toString());
      return !new BigNumber(allowanceBalance).isLessThanOrEqualTo(new BigNumber(youWillPay));
    } catch (e) {
      console.log('e', e);
      return false;
    }
  };

  /**
   * check Currency
   * @param addressOwner
   * @param dataForm
   * @param nft
   * @param nftifyExchangeAddress
   * @param tokenAddress
   * @param type
   * @param callback
   */
  approveCurrency = async (
    library: any,
    addressOwner: string,
    nftifyExchangeAddress: string,
    tokenAddress: string,
    type: string,
    callback: any,
    dispatch: any,
    canCoinUseBiconomy: any,
    bcData: string,
    chainId: string,
  ) => {
    if (checkTypeBuyNow(type)) {
      callback(BUY_STEP.APPROVE_FIRSTIME);
    }
    const useBiconomy = checkUseBiconomy(bcData);
    try {
      if (canCoinUseBiconomy && useBiconomy) {
        await approveCurrencyBiconomy({
          library,
          account: addressOwner,
          nftifyExchangeAddress,
          chainId,
          tokenAddress,
          bcData,
          callbackProcessing: () => {
            dispatch(setApproveStatus(true));
          },
          callbackSuccess: () => {
            callback(BUY_STEP.APPROVE_CURRENCY);
          },
          callbackError: () => {
            if (checkTypeBuyNow(type)) {
              callback(BUY_STEP.ERROR);
            } else {
              callback(false);
            }
          },
        });
      } else {
        const tokenInst = getContract(tokenAddress, TokenJSON.output.abi, library, addressOwner);
        const res = await tokenInst.approve(nftifyExchangeAddress, this.initUnit256);
        dispatch(setApproveStatus(true));
        const receipt = await library.waitForTransaction(res.hash);
        if (receipt.status === 1) {
          callback(BUY_STEP.APPROVE_CURRENCY);
        }
      }
    } catch (e) {
      console.log('e', e);
      if (checkTypeBuyNow(type)) {
        callback(BUY_STEP.ERROR);
      } else {
        callback(false);
      }
    }
  };

  /**
   * check Currency
   * @param addressOwner
   * @param dataForm
   * @param nft
   * @param nftifyExchangeAddress
   * @param tokenAddress
   * @param type
   * @param callback
   */
  checkCurrency = async (
    library: any,
    addressOwner: string,
    dataForm: any,
    nft: any,
    nftifyExchangeAddress: string,
    tokenAddress: string,
    type: string,
    callback: any,
    coinDecimal: number,
    currentResellItem?: any,
    featureResellId?: string,
    fiatPayment?: boolean,
  ) => {
    let tokenInst, allowance;

    const sellOrder = nft.sellOrder;

    if (!isNativeToken(tokenAddress) && !fiatPayment) {
      tokenInst = getContract(tokenAddress, TokenJSON.output.abi, library, addressOwner);
      allowance = await tokenInst.allowance(addressOwner, nftifyExchangeAddress);
    }

    const { discountCode, discountPercent, unitPrice } = dataForm || {};
    let price = '';

    if (discountCode) {
      price = calculateDiscountPrice(unitPrice, discountPercent);
    } else {
      price = unitPrice;
    }

    const cost = calculateCost(dataForm.quantity, price).toNumber();

    // let soldQuantity: any;
    // if (currentResellItem) {
    //   soldQuantity = await this._getSoldQuantityBySaleOrder(
    //     library,
    //     nftifyExchangeAddress,
    //     currentResellItem?.metadata?.signResell,
    //   );
    // } else {
    //   soldQuantity = await this._getSoldQuantityBySaleOrder(
    //     library,
    //     nftifyExchangeAddress,
    //     sellOrder.metadata.signSaleOrder,
    //   );
    // }

    const { balance } = await this.getBalance(library, tokenAddress, addressOwner, coinDecimal);

    if (isNativeToken(tokenAddress) || fiatPayment || greaterThanOrEqualTo(formatUnits(allowance, 'wei'), cost)) {
      if (checkTypeBuyNow(type)) {
        callback(BUY_STEP.APPROVE);
      }

      this._checkBalance({
        library,
        balance,
        cost,
        dataForm,
        nft,
        addressOwner,
        nftifyExchangeAddress,
        tokenAddress,
        type,
        callback,
        coinDecimal,
        currentResellItem,
        featureResellId,
        fiatPayment,
      });
    }
  };

  // check approve token
  checkApproveToken = async ({
    nft,
    currentAccount,
    library,
    nftExchangeAddress,
  }: {
    nft: any;
    currentAccount: string;
    library: any;
    nftExchangeAddress: string;
  }) => {
    if (!nft) {
      return false;
    }
    let status = false;
    try {
      const nftType = nft.type;
      const collectionAddress = nft.collection?.contractAddress;
      let contractCollectionInst;

      if (nftType === CHAIN_TYPE_ERC.ERC_1155.VALUE) {
        contractCollectionInst = getContract(collectionAddress, Nftify1155CollectionAbi, library, currentAccount);
      } else {
        contractCollectionInst = getContract(collectionAddress, Nftify721CollectionAbi, library, currentAccount);
      }
      status = await contractCollectionInst.isApprovedForAll(currentAccount, nftExchangeAddress);
    } catch (e) {
      console.log(`e`, e);
    }
    return status;
  };

  // approve token
  approveToken = async ({
    nft,
    currentAccount,
    library,
    nftExchangeAddress,
    callbackSuccess,
    callbackError,
    bcData,
    chainId,
  }: {
    nft: any;
    currentAccount: string;
    library: any;
    nftExchangeAddress: string;
    callbackSuccess: any;
    callbackError: any;
    bcData: any;
    chainId: string;
  }) => {
    if (!nft) {
      callbackError();
    }
    const nftType = nft.type;
    const collectionAddress = nft.collection?.contractAddress;
    let contractCollectionInst;
    let abi: any;
    try {
      if (nftType === CHAIN_TYPE_ERC.ERC_1155.VALUE) {
        abi = Nftify1155CollectionAbi;
        contractCollectionInst = getContract(collectionAddress, Nftify1155CollectionAbi, library, currentAccount);
      } else {
        abi = Nftify721CollectionAbi;
        contractCollectionInst = getContract(collectionAddress, Nftify721CollectionAbi, library, currentAccount);
      }
      const isSupportApproveBico = await contractCollectionInst.supportsInterface(COLLECTION_BICO_INTERFACE_ID);
      const useBiconomy = checkUseBiconomy(bcData);
      if (isSupportApproveBico && useBiconomy) {
        await approveTokenColBiconomy({
          library,
          account: currentAccount,
          nftifyExchangeAddress: nftExchangeAddress,
          chainId,
          contractAddress: collectionAddress,
          bcData,
          abi,
          callbackProcessing: () => {},
          callbackSuccess: callbackSuccess,
          callbackError: callbackError,
        });
      } else {
        const approveRes = await contractCollectionInst.setApprovalForAll(nftExchangeAddress, true);
        const receipt = await library.waitForTransaction(approveRes.hash);
        if (receipt.status === 1) {
          callbackSuccess();
        } else {
          callbackError();
        }
      }
    } catch (e) {
      callbackError(e);
    }
  };

  signResell = async ({
    library,
    creator,
    callbackError,
    callbackSuccess,
    nft,
    resellOrderData,
    coinDecimal,
    tokenAddress,
  }: {
    library: any;
    creator: string;
    contractAddress: string;
    callbackError: any;
    callbackSuccess: any;
    collectionId: string;
    nft: any;
    resellOrderData: any;
    coinDecimal: any;
    tokenAddress: any;
  }) => {
    let signResellData = null;
    let hashResell = null;
    const resellOrderSalt = getCurrentTime();
    if (!nft) {
      callbackError();
    }
    try {
      const tokenId = nft.tokenId;
      const quantity = resellOrderData?.quantity;
      const price = resellOrderData?.price;
      const offerMode = OFFER_MODE[0];
      const collectionAddress = nft.collection?.contractAddress;
      hashResell = ethers.utils.solidityKeccak256(
        ['uint256', 'uint256', 'uint256', 'uint256', 'uint8', 'address', 'address', 'address'],
        [
          convertTokenIdToHex(tokenId),
          quantity,
          convertPrice(price, coinDecimal),
          resellOrderSalt,
          offerMode,
          creator,
          tokenAddress,
          collectionAddress,
        ],
      );
      const sigHashBytes = ethers.utils.arrayify(hashResell);

      if (library?.wc) {
        const wcMessage = ethers.utils.hexlify(sigHashBytes);
        signResellData = await library.wc.signPersonalMessage([wcMessage, creator]);
      } else {
        const signer = await library.getSigner(creator);
        signResellData = await signer.signMessage(sigHashBytes);
      }
      callbackSuccess({ signResell: signResellData, resellOrderSalt, hashResell });
    } catch (e) {
      console.log('error', e);
      callbackError();
    }
  };

  /**
   * Check Balance
   * @param balance
   * @param cost
   * @param dataForm
   * @param nft
   * @param addressOwner
   * @param nftifyExchangeAddress
   * @param tokenAddress
   * @param type
   * @param callback
   */
  _checkBalance = async ({
    library,
    balance,
    cost,
    dataForm,
    nft,
    addressOwner,
    nftifyExchangeAddress,
    tokenAddress,
    type,
    callback,
    coinDecimal,
    currentResellItem,
    featureResellId,
    fiatPayment,
  }: {
    library: any;
    balance: number;
    cost: number;
    dataForm: any;
    nft: any;
    addressOwner: string;
    nftifyExchangeAddress: string;
    tokenAddress: string;
    type: string;
    callback: any;
    coinDecimal: number;
    currentResellItem?: any;
    featureResellId?: string;
    fiatPayment?: boolean;
  }) => {
    if (fiatPayment || greaterThanOrEqualTo(balance, cost)) {
      if (checkTypeBuyNow(type)) {
        const { imageUrl, name, royaltyFee } = nft;
        const sellOrder = nft.sellOrder;
        const listingTime = getCurrentTime();
        const tokenId = convertTokenIdToHex(nft.tokenId);
        const saleOrderSalt = sellOrder?.metadata?.saleOrderSalt;
        const amount = dataForm.quantity;
        const saltBuyNow = listingTime;
        const contractAddress = nftifyExchangeAddress;
        const nftResellOrder = currentResellItem;
        const { _id: nftResellOrderId, reSellOrderId } = nftResellOrder || {};

        if (isEmpty(currentResellItem)) {
          const dataParams = {
            tokenID: tokenId,
            amount,
            salt: saltBuyNow,
            saleOrderSalt,
            reciever: addressOwner,
            contractAddress,
            type: 0,
            txId: '',
            chainId: '',
            exchangeRate: 0,
          };
          // buy from store owner
          callback(BUY_STEP.BUYNOW_FORM_STORE, '', dataParams);
        } else {
          const dataParams = {
            nftOrderResellId: nftResellOrderId || reSellOrderId,
            resellBuySalt: saltBuyNow,
            nftName: name,
            imageUrl: imageUrl,
            networkAddress: addressOwner,
            quantity: amount, //number of copy buy
            price: nftResellOrder.price,
            type: CONTRACT_PROCESS_STATUS.PROCESSING,
            exchangeRate: nftResellOrder.exchangeRate,
            royaltyFee: royaltyFee,
          };
          // buy from resell
          callback(BUY_STEP.BUYNOW_FORM_RESELL, '', dataParams, dataForm);
        }
      } else {
        if (checkTypeBid(type)) {
          callback(TYPE_CHECK_CURRECY.BID);
        }
        const { signature, hash, objectNft } = await this.signTransaction(
          library,
          dataForm,
          nft,
          addressOwner,
          nftifyExchangeAddress,
          callback,
          coinDecimal,
        );
        callback(signature, hash, objectNft);
      }
    } else {
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, i18n?.t('message.E45'));
      if (checkTypeBuyNow(type)) {
        callback(BUY_STEP.ERROR);
      } else {
        callback(null);
      }
    }
  };

  /**
   * sign Transaction
   * @param txObject
   */
  signTransaction = async (
    library: any,
    dataForm: any,
    nft: any,
    addressOwner: string,
    nftifyExchangeAddress: string,
    callback: any,
    coinDecimal: number,
  ) => {
    let signature = null;
    let hash = null;
    const listingTime = getCurrentTime();

    const sellOrder = nft?.sellOrder || {};
    let expiredTime = nft.expiredTime.toString();
    const isAuction = sellOrder.type === SELL_ORDER_TYPE.TIME_AUCTION;
    const isOnsaleSellOrder =
      sellOrder.status === SELL_ORDER_STORE_STATUS.ACTIVE ||
      sellOrder.status === SELL_ORDER_STORE_STATUS.CANCEL_PROCESSING;
    if (isAuction && isOnsaleSellOrder) {
      expiredTime =
        Math.floor(new Date(sellOrder.expiredDate).getTime() / 1000) -
        Math.floor(new Date(sellOrder.startDate).getTime() / 1000);
    }
    const objectNft = {
      dataForm,
      nft,
      addressOwner,
      listingTime,
      expiredTime,
    };
    try {
      hash = ethers.utils.solidityKeccak256(
        ['uint256', 'uint256', 'uint256', 'uint256', 'uint256', 'uint256', 'uint256', 'address', 'address'],
        [
          convertTokenIdToHex(nft.tokenId),
          dataForm.quantity,
          convertPrice(dataForm.unitPrice, coinDecimal),
          listingTime,
          expiredTime.toString(),
          listingTime,
          nft.sellOrder?.metadata?.saleOrderSalt,
          addressOwner,
          nftifyExchangeAddress,
        ],
      );

      const nftifyInst: any = getContract(nftifyExchangeAddress, TokenJSON.output.abi, library, addressOwner);
      const sigHashBytes = ethers.utils.arrayify(hash);
      console.log(library);
      if (library?.wc) {
        const wcMessage = ethers.utils.hexlify(hash);
        signature = await nftifyInst.provider.provider.send('personal_sign', [wcMessage, addressOwner]);
      } else {
        signature = await nftifyInst.signer.signMessage(sigHashBytes);
      }
    } catch (e) {
      console.log('e', e);
      callback(null);
    } finally {
      return {
        signature,
        hash,
        objectNft,
      };
    }
  };

  /**
   * get NFT balance
   * @param nftifyAddress
   * @param tokenIds Array<[binary]>
   */

  getNFTBalanceOfBatch = async (
    library: any,
    nftifyAddress: string,
    tokenIds: Array<string>,
    addressWallet: string,
  ) => {
    try {
      if (addressWallet) {
        //TODO: validate tokenId is uint256
        const listAddresses = new Array(tokenIds.length).fill(addressWallet);
        const initBalanceOfBatch = getContract(nftifyAddress, NFTBalanceJSON.output.abi, library);
        const numberNft = await initBalanceOfBatch.balanceOfBatch(listAddresses, tokenIds);
        const newNumberNft = numberNft.map((item: any) => formatUnits(item, 'wei'));

        return newNumberNft;
      }
    } catch (error) {
      return null;
    }

    return null;
  };

  getNFT721Balance = async (library: any, nftifyAddress: string, tokenId: string, addressWallet: string) => {
    try {
      const currentUserAddress = addressWallet;
      if (currentUserAddress) {
        //TODO: validate tokenId is uint256
        const contractBalance721 = getContract(nftifyAddress, NFT721BalanceJSON.output.abi, library);
        const owner = await contractBalance721.ownerOf(tokenId);
        if (owner?.toLowerCase() === currentUserAddress?.toLowerCase()) {
          return 1;
        }
        return 0;
      }
    } catch (error) {
      return 0;
    }

    return 0;
  };

  cancelResell = async ({
    library,
    nft,
    resellOrderData,
    nftifyExchangeAddress,
    creator,
    callback,
    coinDecimal,
    chainId,
    bcData,
    bicoMetaAddress,
  }: {
    library: any;
    nft: any;
    resellOrderData: any;
    nftifyExchangeAddress: string;
    tokenAddress: string;
    creator: string;
    callback: any;
    coinDecimal: number;
    chainId: string;
    bcData: string;
    bicoMetaAddress: string;
  }) => {
    const { metadata, _id: resellOrderId, price } = resellOrderData;
    const { walletAdmin, signResellOrderAdmin } = metadata || {};
    const resellOrderQuantity = resellOrderData.saleQuantity?.toString();
    const contractInst = getContract(nftifyExchangeAddress, NftifyJSON.abi, library, creator);
    // data: sellOrderID(0), sellOrderSupply(1), type(2)
    const data = [add0x(resellOrderId), resellOrderQuantity, CANCEL_CONTRACT_TYPE.CANCEL_SELL_ORDER_RESELL];
    // addr: signer(0)
    const addr = [walletAdmin, creator];
    // strs: internalTxID(0)
    const strs = [resellOrderId];
    // signatures: sellOrderSignature(0)
    const signatures = [signResellOrderAdmin];
    const dataCancel = [data, addr, strs, signatures];
    logDataDev('dataCancel', dataCancel);
    const useBiconomy = checkUseBiconomy(bcData);
    const callbackProcessing = (txId: string) => {
      callback({ step: STEP_CANCEL_RESELL.PROCESSING, txId, resellOrderId });
    };
    const callbackSuccess = (txId?: string) => {
      callback({ step: STEP_CANCEL_RESELL.SUCCESS, txId, resellOrderId });
    };
    const callbackError = () => {
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E65');
      callback({ step: STEP_CANCEL_RESELL.FAIL });
    };
    try {
      if (useBiconomy && !isNativeToken(tokenAddress)) {
        await cancelResellOrderBiconomy({
          library,
          account: creator,
          dataCancel,
          chainId,
          nftifyExchangeAddress,
          price: convertPrice(price, coinDecimal),
          tokenID: nft.tokenIdDecimal,
          amount: resellOrderQuantity,
          bcData,
          bicoMetaAddress,
          nftTokenType: nft?.type || '',
          collectionAddress: nft?.collection?.contractAddress,
          callbackProcessing,
          callbackSuccess,
          callbackError,
        });
      } else {
        const res = await contractInst.cancelSaleOrder(...dataCancel);
        callbackProcessing(res.hash);
        const receipt = await res.wait();
        if (receipt.status) {
          callbackSuccess(res.hash);
        } else {
          callbackError();
        }
      }
    } catch (e: any) {
      console.log(`e`, e);
      showErrorBico(e);

      if (!checkIsRejectedByUser(e)) {
        showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E65');
      }
      callback({ step: STEP_CANCEL_RESELL.FAIL });
    }
  };

  transferNft = async ({
    library,
    collectionContractAddress,
    creator,
    transferAddress,
    quantity,
    tokenIdDecimal,
    type,
    reject,
    callback,
    bcData,
    bicoMetaAddress,
    chainId,
    nftifyExchangeAddress,
  }: {
    library: any;
    collectionContractAddress: string;
    creator: string;
    transferAddress: any;
    quantity: any;
    tokenIdDecimal: any;
    type: any;
    reject: any;
    callback: any;
    bcData: string;
    bicoMetaAddress: string;
    chainId: string;
    nftifyExchangeAddress: string;
  }) => {
    const NftifyABI = type === CHAIN_TYPE_ERC.ERC_1155.VALUE ? Nftify1155CollectionAbi : Nftify721CollectionAbi;
    try {
      const callbackProcessing = (txId: string) =>
        callback({ status: FINISH_STATUS.PROCESSING, transactionHash: txId });
      const callbackSuccess = (txId: string) => callback({ status: FINISH_STATUS.SUCCESS, transactionHash: txId });
      const callbackError = () => callback({ status: FINISH_STATUS.ERROR });
      const useBiconomy = checkUseBiconomy(bcData);
      if (useBiconomy) {
        await transferNftBiconomy({
          library,
          account: creator,
          chainId,
          tokenIdDecimal,
          quantity,
          bcData,
          bicoMetaAddress,
          nftTokenType: type || '',
          collectionAddress: collectionContractAddress,
          toAddress: transferAddress,
          transferNftAbi: NftifyABI,
          nftifyExchangeAddress,
          callbackProcessing,
          callbackSuccess,
          callbackError,
        });
      } else {
        const contractCollectionInst = getContract(collectionContractAddress, NftifyABI, library, creator);
        const safeTransferFrom = [creator, transferAddress, tokenIdDecimal, quantity];
        logDataDev('safeTransferFrom', safeTransferFrom);
        let res;
        if (type === CHAIN_TYPE_ERC.ERC_1155.VALUE) {
          res = await contractCollectionInst.safeTransferFrom(creator, transferAddress, tokenIdDecimal, quantity, []);
        }
        if (type === CHAIN_TYPE_ERC.ERC_721.VALUE) {
          res = await contractCollectionInst.transferFrom(creator, transferAddress, tokenIdDecimal);
        }
        callbackProcessing(res?.hash);
        const receipt = await library.waitForTransaction(res.hash);
        if (receipt.status) {
          console.log('res?.hash', res?.hash);
          callbackSuccess(res?.hash);
        } else {
          callbackError();
        }
      }
    } catch {
      reject();
    }
  };

  openBox = async ({
    creator,
    library,
    nftExchangeAddress,
    boxData,
    internalTxId,
    callbackProcessing,
    callbackSuccess,
    callbackError,
    bcData,
    bicoMetaAddress,
    chainId,
  }: OpenBoxProps) => {
    try {
      /**
       * @dev Open box
       * @param data [0] box id, [1-...] token ids
       * @param addr [0] owner, [1] signer, [2] box's collection, [3-...] token's collection
       * @param strs [0] internalTxId
       * @param signatures [0] openBoxSignature, [1-...] boxSignatures
       */

      const contractInst = getContract(nftExchangeAddress, NftifyJSON.abi, library, creator);
      const {
        tokenIdOfBox,
        openBoxSignature,
        collectionAddress,
        adminSigner,
        listNftSignature,
        tokenIds,
        collectionAddOfNft,
      } = boxData || {};
      const data = [tokenIdOfBox, ...tokenIds];
      const addr = [creator, adminSigner, collectionAddress, ...collectionAddOfNft];
      const strs = [internalTxId];
      const signatures = [openBoxSignature, ...listNftSignature];
      const dataOpen = [data, addr, strs, signatures];

      logDataDev('dataOpen', dataOpen);

      const useBiconomy = checkUseBiconomy(bcData);
      if (useBiconomy) {
        await openBoxBiconomy({
          library,
          account: creator,
          nftifyExchangeAddress: nftExchangeAddress,
          dataOpen,
          tokenIdOfBox,
          amount: tokenIds?.length || 0,
          bcData,
          bicoMetaAddress,
          collectionAddress,
          callbackProcessing: (txId: any) => callbackProcessing(txId),
          callbackSuccess: (txId: any) => callbackSuccess(txId),
          callbackError: callbackError,
          chainId,
        });
      } else {
        const res = await contractInst.openBox(...dataOpen);
        callbackProcessing(res.hash);
        const receipt = await res.wait();
        if (receipt.status) {
          callbackSuccess(res.hash);
        } else {
          callbackError();
        }
      }
    } catch (e) {
      callbackError(e);
      showErrorBico(e);
    }
  };

  claimAirdrop = async ({
    creator,
    library,
    nftExchangeAddress,
    airdropData,
    callbackProcessing,
    callbackSuccess,
    callbackError,
    bcData,
    bicoMetaAddress,
    chainId,
  }: ClaimNftProps) => {
    try {
      /**
       * @dev Claim NFTs from airdrop event
       * @param data [0] start, [1] end, [2] limitation, [3--] tokenIds, [..] amounts, [..] types,  [..] quantities
       * @param addr [0] receiver, [1] signer, [2--] collections
       * @param strs [0] internalTxId
       * @param signatures [0] airdropEventSignature, [1] airdropClaimSignature
       */

      const contractInst = getContract(nftExchangeAddress, NftifyJSON.abi, library, creator);
      const {
        start,
        end,
        limitation,
        amounts,
        types,
        walletAdmin,
        airdropEventSignature,
        airdropClaimSignature,
        tokenIds,
        collections,
        internalTxId,
        quantities,
        total,
      } = airdropData || {};

      // const contractType = types.map((item: any) => getContractTokenType(item));

      const dataRaw = [start, end, limitation, ...tokenIds, ...amounts, ...types, ...quantities];
      const data = dataRaw.map((item) => item?.toString() || '');
      const addr = [creator, walletAdmin, ...collections];
      const strs = [internalTxId];
      const signatures = [airdropEventSignature, airdropClaimSignature];
      const dataClaim = [data, addr, strs, signatures];

      logDataDev('dataClaim', dataClaim);

      const useBiconomy = checkUseBiconomy(bcData);
      if (useBiconomy) {
        await claimAirdropBiconomy({
          library,
          account: creator,
          nftifyExchangeAddress: nftExchangeAddress,
          claimData: dataClaim,
          data: {
            start: start.toString(),
            end: end.toString() || '',
            limitation: limitation.toString(),
            quantity: total,
          },
          bcData,
          bicoMetaAddress,
          callbackProcessing: (txId: any) => callbackProcessing(txId),
          callbackSuccess: (txId: any) => callbackSuccess(txId),
          callbackError: callbackError,
          chainId,
        });
      } else {
        const res = await contractInst.claimAirdrop(...dataClaim);
        callbackProcessing(res.hash);
        const receipt = await res.wait();
        if (receipt.status) {
          callbackSuccess(res.hash);
        } else {
          callbackError();
        }
      }
    } catch (e) {
      callbackError(e);
      showErrorBico(e);
    }
  };

  burnToRedeem = async ({
    currentAccount,
    library,
    nftifyExchangeAddress,
    dataRedeemSign,
    callbackProcessing,
    callbackSuccess,
    callbackError,
  }: any) => {
    try {
      const contractInst = getContract(nftifyExchangeAddress, NftifyJSON.abi, library, currentAccount);

      logDataDev('dataBurnRedeem', dataRedeemSign);

      const res = await contractInst.executeBurnRedeem(dataRedeemSign);

      callbackProcessing(res.hash);
      const receipt = await res.wait();
      if (receipt.status) {
        callbackSuccess(res.hash);
      } else {
        callbackError();
      }
    } catch (e) {
      callbackError(e);
    }
  };
}
