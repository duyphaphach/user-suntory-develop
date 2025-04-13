import { FC, useEffect, useState, useRef } from 'react';
import classNames from 'classnames';
import { get } from 'lodash';
import { useWeb3React } from '@web3-react/core';

import {
  BUY_STATUS,
  BUY_STEP,
  CONTRACT_PROCESS_STATUS,
  CURRENT_WALLET,
  FINISH_STATUS,
  SOCKET_EVENT,
  TYPE_CHECK_CURRECY,
  TYPE_OF_ANT_DESIGN,
} from '@common//constant';
import BuyNow from '../BuyNow';
import ApproveModal from '../BuyNow/Approve';
import CompleteModal from '../BuyNow/Complete';
import FinishModal from '../BuyNow/Finish';
import WalletService from 'services/accounts/WalletService';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectBicoMetaAddress, selectNftifyExchangeAddress } from 'redux/layout/selector';
import {
  calculateCost,
  calculateDiscountPrice,
  getCurrentTime,
  getPhysicalItem,
  getShippingInfo,
  multipliedNumber,
} from 'utils';
import { selectCanCoinUseBiconomy, selectCoinDecimal, selectCoinRate, selectTokenAddress } from 'redux/coin/selector';
import { setApproveStatus } from 'redux/home/slice';
import {
  selectBCData,
  selectChainId,
  selectFeatureResellId,
  selectIsCardanoChain,
  selectStorePayoutAddress,
} from 'redux/preference/selector';
import NfitifyModalComponent from 'components/Base/Modal';
import { useCheckApproveCurrency, useSocket } from '@common//customHook';
import { useBuyNowFromResell, useBuyNowFromStore } from '@common//customHook/resell';
import { selectShippingInfo, selectWertConvertData } from 'redux/nft/selector';
import FiatPaymentByWert from '../FiatPaymentByWert';
import { selectIsDarkmode } from '@components//Header/selector';
import { getBuyNowData, getPriceAndPriceUnconverted, getBuyResellData, calculateWertPriceDetail } from 'utils/fiat';
import { PAYMENT_TYPE } from '@common//constant/fiat';
import BuyNowCardano from '../BuyNow/BuyNowCardano';
import { handleBuyNowCardano } from 'utils/cardano';
import { selectAccountCardano } from 'redux/home/selector';
import showMessage from '@components//Message';
import { getProvider } from 'utils/helpers';
import { checkStatusCrossmintData, checkStatusPurchaseApi } from 'services/NFT';

type BuyNowType = {
  isVisible: boolean;
  toggleModal: any;
  nft: any;
  currentResellOrderItem?: any;
  isBox?: boolean;
  currentWallet?: string;
  callBack?: any;
};

const ModalBuyNow: FC<BuyNowType> = (props) => {
  const wallet = new WalletService().getInstance();
  const { isVisible, toggleModal, nft, currentResellOrderItem, isBox, currentWallet, callBack } = props;
  const paymentDefault = currentWallet === CURRENT_WALLET.WEB2 ? PAYMENT_TYPE.FIAT : PAYMENT_TYPE.CRYPTO;
  let currentSellOrder = nft?.sellOrder;
  if (currentResellOrderItem) {
    currentSellOrder = currentResellOrderItem;
  }
  const { isShowModalShipping } = getPhysicalItem(currentSellOrder, nft);

  const currencyKey = currentSellOrder?.currencyKey;
  const currencyName = currentSellOrder?.currencyName;
  // library,
  const dispatch = useAppDispatch();
  const { chainId, account, connector } = useWeb3React();
  const chainIdWeb2 = useAppSelector(selectChainId);
  const addressWeb2 = useAppSelector((state) => state.AuthenSlice?.address);

  const library = getProvider(connector?.provider);
  const accountCardano = useAppSelector(selectAccountCardano);

  const valuesRef = useRef<any>(null);
  const formikRef = useRef<any>(null);

  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const coinDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const featureResellId = useAppSelector(selectFeatureResellId);
  const storePayoutAddress = useAppSelector(selectStorePayoutAddress);
  const shippingInfo = useAppSelector(selectShippingInfo);
  const bcData = useAppSelector(selectBCData);
  const bicoMetaAddress = useAppSelector(selectBicoMetaAddress);
  const canCoinUseBiconomy = useAppSelector(selectCanCoinUseBiconomy(currencyKey));
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  let coinRate = get(currentSellOrder, 'exchangeRate');
  const currentCoinRate = useAppSelector(selectCoinRate(currencyKey));
  if (!coinRate) {
    coinRate = currentCoinRate;
  }

  const [isLoading, setIsLoading] = useState(false);
  const [buyNowStep, setBuyNowStep] = useState(BUY_STEP.BUY_NOW);
  const [statusTransaction, setStateTransaction] = useState(FINISH_STATUS.PROCESSING);
  const [totalAmount, setTotalAmount] = useState('0');
  const [transactionHash, setTransactionHash] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [initialDiscountCode, setInitialDiscountCode] = useState(undefined);
  const [initialDiscountPercent, setInitialDiscountPercent] = useState(0);
  const [isLoadingApprove, setIsLoadingApprove] = useState(false);
  const [dataForm, setDataForm] = useState<any>(null);
  const [fiatData, setFiatData] = useState<any>(null);
  const [payment, setPayment] = useState(paymentDefault);
  const [crossmintData, setCrossmintData] = useState<any>(null);
  const [internalTxId, setInternalTxId] = useState<string>('');
  const [crossMintOrderId, setCrossMintOrderId] = useState<any>(null);
  const isDarkMode = useAppSelector(selectIsDarkmode);
  const [paidAmountFiat, setPaidAmountFiat] = useState<any>(null);
  const [youWillPay, setYouWillPay] = useState<any>(null);
  const wertConvertData = useAppSelector(selectWertConvertData);
  const { ticker, fee_percent: feePercent, currency_miner_fee: currencyMinerFee } = wertConvertData || {};

  const onChangePayment = (type: any) => () => {
    setDataForm(null);
    setPayment(type);
  };
  const isFiatPayment = payment === PAYMENT_TYPE.FIAT;

  const { statusApprove, setStatusApprove } = useCheckApproveCurrency(
    tokenAddress,
    nftifyExchangeAddress,
    isVisible,
    youWillPay,
    coinDecimal,
  );

  useEffect(() => {
    setBuyNowStep(BUY_STEP.BUY_NOW);
    setQuantity('');
    setInitialDiscountCode(undefined);
    setInitialDiscountPercent(0);
    setTotalAmount('0');
    if (!isVisible && currentWallet !== CURRENT_WALLET.WEB2) {
      onChangePayment(PAYMENT_TYPE.CRYPTO)();
    }
  }, [isVisible]);

  useEffect(() => {
    // close modal buynow when change account
    if (isVisible) {
      toggleModal(false);
      setBuyNowStep(BUY_STEP.BUY_NOW);
    }
  }, [account]);

  const callbackGetInteralTxIdSuccess = (buyNowApiData: any, dataParamsBuyNow: any) => {
    const { _id: internalTxId } = buyNowApiData || {};
    setInternalTxId(internalTxId);
    setIsLoading(false);
    if (isFiatPayment) {
      const { amount } = dataParamsBuyNow || {};
      const { price, priceUnconverted } = getPriceAndPriceUnconverted(nft?.sellOrder, dataParamsBuyNow, coinDecimal);
      const dataBuyNow = getBuyNowData({
        data: nft,
        buyNowApiData,
        tokenAddress,
        price,
        amount,
        account,
        chainId,
        isFiat: true,
      });
      setCrossmintData({
        config: {
          data: dataBuyNow[0].map((item) => item + ''),
          addr: dataBuyNow[1],
          strs: dataBuyNow[2],
          signatures: dataBuyNow[3],
        },
        internalTxId,
      });
      // const total = calculateCost(amount, priceUnconverted).toString();
      // setFiatData({ dataBuyNow, internalTxId, nftifyExchangeAddress, receiver: account, cost: total });
      // setBuyNowStep(BUY_STEP.FIAT_PAYMENT);
      return;
    }
    if (internalTxId && dataParamsBuyNow) {
      wallet.buyNow(
        library,
        nft,
        nftifyExchangeAddress,
        tokenAddress,
        account,
        dataParamsBuyNow,
        TYPE_CHECK_CURRECY.BUY_NOW,
        buyNowCallback,
        coinDecimal,
        buyNowApiData,
        storePayoutAddress,
        chainId,
        bcData,
        bicoMetaAddress,
      );
    }
  };

  const callbackGetInteralTxIdFailed = () => {
    setBuyNowStep(BUY_STEP.BUY_NOW);
    setIsLoading(false);
  };

  const { createBuyNftByBuyer, deleteBuyNow, buyNftByBuyer } = useBuyNowFromStore(
    callbackGetInteralTxIdSuccess,
    callbackGetInteralTxIdFailed,
    isBox,
  );

  const callbackGetInteralTxIdResellSuccess = (dataTmpPurchaseResell: any, dataParamsBuyNow: any) => {
    const { _id: internalTxId } = dataTmpPurchaseResell || {};
    if (dataTmpPurchaseResell?._id && dataParamsBuyNow) {
      if (isCardanoChain) {
        handlebuyNowCardano(dataTmpPurchaseResell, dataParamsBuyNow);
        return;
      }
      if (isFiatPayment) {
        const { quantity: amount } = dataParamsBuyNow || {};
        const { price, priceUnconverted } = getPriceAndPriceUnconverted(
          currentSellOrder,
          dataParamsBuyNow,
          coinDecimal,
        );
        const dataBuyResell = getBuyResellData({
          nft,
          dataTmpPurchaseResell,
          nftResellOrder: currentSellOrder,
          coinDecimal,
          chainId,
          amount,
          tokenAddress,
          currentAccount: account,
          isFiat: true,
        });
        const total = calculateCost(amount, priceUnconverted).toString();
        setFiatData({
          dataBuyResell,
          internalTxId,
          nftifyExchangeAddress,
          receiver: account,
          cost: total,
        });
        setBuyNowStep(BUY_STEP.FIAT_PAYMENT);
        return;
      }
      wallet.buyNowFromResell({
        nft,
        nftExchangeAddress: nftifyExchangeAddress,
        library,
        currentAccount: account,
        nftResellOrder: currentResellOrderItem,
        coinDecimal,
        dataForm: dataParamsBuyNow,
        tokenAddress,
        callback: buyNowCallback,
        dataTmpPurchaseResell,
        storePayoutAddress,
        chainId,
        bcData,
        bicoMetaAddress,
      });
    }
  };

  const { createBuyNowFromResellTmp, deleteBuyNowFromResellTmpSaga, buyNowFromResellTmp } = useBuyNowFromResell(
    callbackGetInteralTxIdResellSuccess,
    callbackGetInteralTxIdFailed,
  );
  useEffect(() => {
    if (isVisible && internalTxId && !isFiatPayment) {
      const interval = setInterval(async () => {
        const res = await checkStatusPurchaseApi(internalTxId);
        if (res?.meta?.code === 0) {
          const handleEvent = () => {
            setBuyNowStep(BUY_STEP.FINISH);
            setStateTransaction(FINISH_STATUS.SUCCESS);
            setPayment(paymentDefault);
            showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'resellCardano.buyNftSuccess');
            setTransactionHash(transactionHash);
            setInternalTxId('');
          };

          if (res?.data?.status === BUY_STATUS.COMPLETED) {
            handleEvent();
            callBack();
          }
        }
      }, 10000);
      return () => clearInterval(interval);
    }
    if (isVisible && crossMintOrderId && isFiatPayment) {
      const interval = setInterval(async () => {
        const res = await checkStatusCrossmintData(crossMintOrderId);
        if (res?.meta?.code === 0 && res?.data?._id) {
          const handleEvent = () => {
            setBuyNowStep(BUY_STEP.FINISH);
            setStateTransaction(FINISH_STATUS.SUCCESS);
            setPayment(paymentDefault);
            showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'resellCardano.buyNftSuccess');
            setTransactionHash(transactionHash);
            setCrossMintOrderId(null);
          };

          handleEvent();
          callBack();
        }
      }, 10000);
      return () => clearInterval(interval);
    }
    if (!isVisible) {
      setCrossMintOrderId(null);
      setInternalTxId('');
    }
  }, [isVisible, internalTxId, crossMintOrderId]);

  const buyNowCallback = async (type: any, txId: any, dataParams: any, internalTxId: string) => {
    setIsLoading(false);
    setDataForm(null);
    setIsLoadingApprove(false);
    switch (type) {
      case BUY_STEP.APPROVE_FIRSTIME:
        setBuyNowStep(BUY_STEP.APPROVE);
        setStateTransaction(FINISH_STATUS.PROCESSING);
        break;
      case BUY_STEP.APPROVE_CURRENCY:
        setStatusApprove(true);
        setBuyNowStep(BUY_STEP.BUY_NOW);
        dispatch(setApproveStatus(false));

        formikRef.current.setValues(valuesRef.current);
        break;
      case BUY_STEP.APPROVE:
        if (payment === PAYMENT_TYPE.CRYPTO) {
          setBuyNowStep(BUY_STEP.COMPLETE);
          setStateTransaction(FINISH_STATUS.PROCESSING);
        }
        break;
      case BUY_STEP.COMPLETE:
        // setBuyNowStep(BUY_STEP.FINISH);
        setTransactionHash(txId);
        buyNftByBuyer({ internalTxId, txId });
        break;
      case BUY_STEP.FINISH:
        setStateTransaction(FINISH_STATUS.SUCCESS);
        break;
      case BUY_STEP.ERROR:
        setBuyNowStep(BUY_STEP.BUY_NOW);
        break;
      case BUY_STEP.BUY_NOW_ERROR:
        deleteBuyNow(internalTxId);
        setInternalTxId('');
        setBuyNowStep(BUY_STEP.BUY_NOW);
        break;
      case BUY_STEP.TRANSACTION_ERROR:
        setStateTransaction(FINISH_STATUS.ERROR);
        setBuyNowStep(BUY_STEP.FINISH);
        break;
      case BUY_STEP.BUY_RESELL_PROCESSING:
        setBuyNowStep(BUY_STEP.FINISH);
        setTransactionHash(txId);
        buyNowFromResellTmp({ internalTxId, txId });
        break;
      case BUY_STEP.BUY_RESELL_SUCCESS:
        setStateTransaction(FINISH_STATUS.SUCCESS);
        break;
      case BUY_STEP.BUY_RESELL_FAIL:
        deleteBuyNowFromResellTmpSaga(internalTxId);
        setBuyNowStep(BUY_STEP.BUY_NOW);
        break;
      case BUY_STEP.BUYNOW_FORM_STORE:
        const { sellOrderId } = nft?.sellOrder || {};
        const { discountCode, discountPercent } = dataForm || {};
        const shippingData = getShippingInfo(isShowModalShipping, shippingInfo);
        setIsLoading(true);
        createBuyNftByBuyer({
          dataParams: {
            ...dataParams,
            shippingInfo: shippingData,
            discountCode,
            discountPercent,
            reciever: currentWallet && currentWallet === CURRENT_WALLET.WEB2 ? addressWeb2 : dataParams?.reciever,
          },
          chainId: currentWallet && currentWallet === CURRENT_WALLET.WEB2 ? chainIdWeb2 : chainId,
          sellOrderId,
          paidAmountFiat: isFiatPayment ? paidAmountFiat : undefined,
          paymentType: payment,
        });
        break;
      case BUY_STEP.BUYNOW_FORM_RESELL:
        createBuyNowFromResellTmp({
          dataParams,
          chainId,
          paidAmountFiat: isFiatPayment ? paidAmountFiat : undefined,
          paymentType: payment,
        });
        break;
    }
  };

  const onBuyNow = async (dataForm: any) => {
    setInternalTxId('');
    const { quantity, unitPrice, discountCode, discountPercent } = dataForm || {};
    const { fiatWillPay } = calculateWertPriceDetail(
      quantity,
      unitPrice,
      discountPercent,
      ticker,
      currencyMinerFee,
      feePercent,
    );
    setPaidAmountFiat(fiatWillPay);
    let totalAmount = '';

    if (discountCode) {
      totalAmount = calculateDiscountPrice(multipliedNumber(quantity, unitPrice), discountPercent);
    } else {
      totalAmount = multipliedNumber(quantity, unitPrice);
    }

    setQuantity(quantity);
    setIsLoading(true);
    setDataForm(dataForm);
    setInitialDiscountCode(discountCode);
    setInitialDiscountPercent(discountPercent);
    setTotalAmount(totalAmount);
  };

  useEffect(() => {
    if (isLoading && dataForm) {
      if (!isCardanoChain) {
        handlingApprove(dataForm);
      } else {
        const saltBuyNow = getCurrentTime();
        const dataParams = {
          nftOrderResellId: currentSellOrder._id,
          resellBuySalt: saltBuyNow,
          nftName: nft.name,
          imageUrl: nft.imageUrl,
          networkAddress: accountCardano,
          quantity: 1, //number of copy buy
          price: currentSellOrder.price,
          type: CONTRACT_PROCESS_STATUS.PROCESSING,
          exchangeRate: currentSellOrder.exchangeRate,
          royaltyFee: nft.royaltyFee,
        };
        createBuyNowFromResellTmp({
          dataParams,
          chainId,
          paidAmountFiat: isFiatPayment ? paidAmountFiat : undefined,
          paymentType: isFiatPayment ? payment : undefined,
        });
      }
    }
  }, [isLoading, JSON.stringify(dataForm)]);

  const handlingApprove = async (dataForm: any) => {
    await wallet.checkCurrency(
      library,
      account,
      dataForm,
      nft,
      nftifyExchangeAddress,
      tokenAddress,
      TYPE_CHECK_CURRECY.BUY_NOW,
      buyNowCallback,
      coinDecimal,
      currentResellOrderItem,
      featureResellId,
      isFiatPayment,
    );
  };

  const handlebuyNowCardano = async (dataTmpPurchaseResell: any, dataParamsBuyNow: any) => {
    setBuyNowStep(BUY_STEP.COMPLETE);
    const txId = await handleBuyNowCardano(currentSellOrder, nft);
    if (txId) {
      setBuyNowStep(BUY_STEP.FINISH);
      setTransactionHash(txId);
      buyNowFromResellTmp({ internalTxId: dataTmpPurchaseResell._id, txId });
    } else {
      setIsLoading(false);
      deleteBuyNowFromResellTmpSaga(dataTmpPurchaseResell._id);
      setBuyNowStep(BUY_STEP.BUY_NOW);
    }
  };

  const onSubmitApprove = async (values: any) => {
    setIsLoadingApprove(true);
    valuesRef.current = values;
    await wallet.approveCurrency(
      library,
      account,
      nftifyExchangeAddress,
      tokenAddress,
      TYPE_CHECK_CURRECY.BUY_NOW,
      buyNowCallback,
      dispatch,
      canCoinUseBiconomy,
      bcData,
      chainId,
    );
  };
  const handleOnCancel = () => {
    toggleModal();
    setPayment(paymentDefault);
    setCrossmintData(null);
  };

  useSocket({
    event: SOCKET_EVENT.BUY_NFT,
    handleEvent: (data: any) => {
      console.log('🚀 ~ data socket:', data);
      const { userReceiver } = data;
      const handleEvent = () => {
        setBuyNowStep(BUY_STEP.FINISH);
        setStateTransaction(FINISH_STATUS.SUCCESS);
        setPayment(paymentDefault);
        showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'resellCardano.buyNftSuccess');
        console.log('data?.txId', data?.txId);
        setTransactionHash(data?.txId);
      };
      if (currentWallet === CURRENT_WALLET.WEB2) {
        if (userReceiver?.toLowerCase() === addressWeb2?.toLowerCase()) {
          handleEvent();
        }
      } else {
        if (userReceiver?.toLowerCase() === account?.toLowerCase()) {
          handleEvent();
        }
      }
    },
    dependences: [nft._id, account],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.BUY_RESELL,
    handleEvent: (data: any) => {
      const { nftId: nftIdSocket, buyerNetworkAddress } = data;
      if (nftIdSocket === nft._id && isCardanoChain && buyerNetworkAddress === accountCardano) {
        showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'resellCardano.buyNftSuccess');
        handleOnCancel();
      }
    },
    dependences: [nft._id, accountCardano],
    nonAuthen: true,
  });

  return (
    <NfitifyModalComponent
      visible={isVisible}
      handleOnCancel={handleOnCancel}
      wrapClassName={classNames('header__modal buy-now__modal modal-form__vertical', {
        'wert-modal': buyNowStep === BUY_STEP.FIAT_PAYMENT,
        'dark-modal': isDarkMode,
      })}
      width={buyNowStep === BUY_STEP.BUY_NOW && payment === PAYMENT_TYPE.FIAT ? 1000 : 545}
      showIconClose={
        buyNowStep === BUY_STEP.BUY_NOW || buyNowStep === BUY_STEP.FINISH || buyNowStep === BUY_STEP.FIAT_PAYMENT
      }
      destroyOnClose
    >
      {buyNowStep === BUY_STEP.BUY_NOW &&
        (!isCardanoChain ? (
          <BuyNow
            nft={nft}
            coinRate={coinRate}
            onSubmit={onBuyNow}
            isLoading={isLoading}
            initialQuantity={quantity}
            onSubmitApprove={onSubmitApprove}
            isLoadingApprove={isLoadingApprove}
            statusApprove={statusApprove}
            currentResellOrderItem={currentResellOrderItem}
            formikRef={formikRef}
            initialDiscountCode={initialDiscountCode}
            initialDiscountPercent={initialDiscountPercent}
            payment={payment}
            onChangePayment={onChangePayment}
            isBox={isBox}
            crossmintData={crossmintData}
            setCrossMintOrderId={setCrossMintOrderId}
            setYouWillPay={setYouWillPay}
          />
        ) : (
          <BuyNowCardano
            nft={nft}
            coinRate={coinRate}
            onSubmit={onBuyNow}
            isLoading={isLoading}
            initialQuantity={quantity}
            onSubmitApprove={onSubmitApprove}
            isLoadingApprove={isLoadingApprove}
            statusApprove={statusApprove}
            currentResellOrderItem={currentResellOrderItem}
            formikRef={formikRef}
            initialDiscountCode={initialDiscountCode}
            initialDiscountPercent={initialDiscountPercent}
            payment={payment}
            onChangePayment={onChangePayment}
            isBox={isBox}
          />
        ))}
      {buyNowStep === BUY_STEP.APPROVE && <ApproveModal currencyKey={currencyKey} />}
      {buyNowStep === BUY_STEP.COMPLETE && (
        <CompleteModal value={totalAmount} nftImage={nft?.imageUrl} currencyName={currencyName} />
      )}
      {buyNowStep === BUY_STEP.FINISH && (
        <FinishModal status={statusTransaction} transactionHash={transactionHash} isBox={isBox} />
      )}
      {buyNowStep === BUY_STEP.FIAT_PAYMENT && <FiatPaymentByWert data={fiatData} />}
    </NfitifyModalComponent>
  );
};

export default ModalBuyNow;
