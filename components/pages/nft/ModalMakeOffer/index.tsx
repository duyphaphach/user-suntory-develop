import { FC, useState, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import { get } from 'lodash';
import { useWeb3React } from '@web3-react/core';
import BigNumber from 'bignumber.js';

import { BUY_STEP, TYPE_CHECK_CURRECY, MAKE_OFFER_STEP } from '@common//constant';
import ApproveModal from '../BuyNow/Approve';
import WalletService from 'services/accounts/WalletService';
import { makeOfferStart } from 'redux/nft/slice';
import showMessage from '@components//Message';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectNftifyExchangeAddress } from 'redux/layout/selector';
import MakeOffer from '../MakeOffer';
import { convertStringToNumber, getShippingInfo, multipliedNumber } from 'utils';
import { selectCanCoinUseBiconomy, selectCoinDecimal, selectCoinRate, selectTokenAddress } from 'redux/coin/selector';
import { setApproveStatus } from 'redux/home/slice';
import NfitifyModalComponent from 'components/Base/Modal';
import { getConnectorWithHooks, useCheckApproveCurrency } from '@common//customHook';
import { selectShippingInfo } from 'redux/nft/selector';
import { selectBCData, selectChainId } from 'redux/preference/selector';
import { selectCurrentWallet } from 'redux/home/selector';
import { getProvider } from 'utils/helpers';

type MakeOfferType = {
  isVisible: boolean;
  toggleModal: any;
  nft: any;
  onSuccess?: any;
};

const ModalMakeOffer: FC<MakeOfferType> = (props) => {
  const { isVisible, toggleModal, nft, onSuccess } = props;

  const { t } = useTranslation('common');

  const dispatch = useAppDispatch();
  const { account, connector } = useWeb3React();
  const library = getProvider(connector?.provider);
  const [makeOfferStep, setMakeOfferStep] = useState(MAKE_OFFER_STEP.MAKE_OFFER);
  const [isLoading, setLoading] = useState(false);
  const [isLoadingApprove, setIsLoadingApprove] = useState(false);

  const valuesRef = useRef<any>(null);
  const formikRef = useRef<any>(null);

  const currencyKey = nft?.sellOrder?.currencyKey;

  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const coinDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const currentCoinRate = useAppSelector(selectCoinRate(currencyKey));
  const shippingInfo = useAppSelector(selectShippingInfo);
  const canCoinUseBiconomy = useAppSelector(selectCanCoinUseBiconomy(currencyKey));
  const bcData = useAppSelector(selectBCData);
  const chainId: number = useAppSelector(selectChainId);
  //check like modalbuynow
  const { statusApprove, setStatusApprove } = useCheckApproveCurrency(tokenAddress, nftifyExchangeAddress, isVisible);

  let coinRate = get(nft, 'sellOrder.exchangeRate');

  if (!coinRate) {
    coinRate = currentCoinRate;
  }

  const callbackError = () => {
    setLoading(false);
  };

  const callbackSuccess = () => {
    toggleModal();
    showMessage('success', t('message.S9'));
    setLoading(false);

    if (onSuccess) {
      onSuccess();
    }
  };

  const checkCurrencyCallback = (signature: any, hash: any, objectNft: any) => {
    if (hash && signature) {
      const nftifyId = objectNft.nft._id;
      const sellOrderId = objectNft.nft.sellOrder.sellOrderId;
      const storeId = objectNft.nft.storeId;
      const { unitPrice, quantity } = objectNft.dataForm;
      const creator = objectNft.addressOwner;
      const expirationTime = objectNft.nft.expiredTime;
      const listingTime = objectNft.listingTime;
      const makeOfferSalt = objectNft.listingTime;
      const shippingData = getShippingInfo(objectNft.nft, shippingInfo);
      const body = {
        nftifyId,
        sellOrderId,
        storeId,
        price: new BigNumber(unitPrice).toString(),
        totalAmount: multipliedNumber(quantity, unitPrice),
        exchangePrice: coinRate,
        quantity: convertStringToNumber(quantity),
        metadata: {
          creator,
          hash,
          signature,
          makeOfferSalt,
          listingTime,
          expirationTime,
        },
        shippingInfo: shippingData,
      };

      dispatch(
        makeOfferStart({
          body,
          callbackSuccess,
          callbackError,
        }),
      );
    } else {
      setLoading(false);
    }
  };

  const onMakeOffer = async (dataForm: any) => {
    const wallet = new WalletService().getInstance();
    await setLoading(true);
    await wallet.checkCurrency(
      library,
      account,
      dataForm,
      nft,
      nftifyExchangeAddress,
      tokenAddress,
      TYPE_CHECK_CURRECY.MAKE_OFFER,
      checkCurrencyCallback,
      coinDecimal,
    );
  };

  const callbackApprove = (data: any) => {
    setIsLoadingApprove(false);

    switch (data) {
      case BUY_STEP.APPROVE_FIRSTIME:
        setMakeOfferStep(MAKE_OFFER_STEP.APPROVE);
        break;
      case BUY_STEP.APPROVE_CURRENCY:
        setStatusApprove(true);
        setMakeOfferStep(MAKE_OFFER_STEP.MAKE_OFFER);
        dispatch(setApproveStatus(false));

        formikRef.current.setValues(valuesRef.current);
        break;
      case BUY_STEP.ERROR:
        setMakeOfferStep(MAKE_OFFER_STEP.MAKE_OFFER);
        break;
    }
  };

  const onSubmitApprove = async (values: any) => {
    setIsLoadingApprove(true);
    setMakeOfferStep(MAKE_OFFER_STEP.APPROVE);
    valuesRef.current = values;
    const wallet = new WalletService().getInstance();
    await wallet.approveCurrency(
      library,
      account,
      nftifyExchangeAddress,
      tokenAddress,
      TYPE_CHECK_CURRECY.BUY_NOW,
      callbackApprove,
      dispatch,
      canCoinUseBiconomy,
      bcData,
      chainId,
    );
  };

  return (
    <NfitifyModalComponent
      visible={isVisible}
      handleOnCancel={toggleModal}
      wrapClassName="header__modal make-offer__modal modal-form__vertical"
      width={545}
      showIconClose={!isLoading && makeOfferStep === MAKE_OFFER_STEP.MAKE_OFFER}
      destroyOnClose
    >
      {makeOfferStep === MAKE_OFFER_STEP.MAKE_OFFER && (
        <MakeOffer
          nft={nft}
          onSubmit={onMakeOffer}
          isLoading={isLoading}
          isLoadingApprove={isLoadingApprove}
          coinRate={coinRate}
          onSubmitApprove={onSubmitApprove}
          statusApprove={statusApprove}
          formikRef={formikRef}
        />
      )}
      {makeOfferStep === MAKE_OFFER_STEP.APPROVE && <ApproveModal currencyKey={currencyKey} />}
    </NfitifyModalComponent>
  );
};

export default ModalMakeOffer;
