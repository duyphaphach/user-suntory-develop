import { FC, useEffect, useState, useRef } from 'react';
import classNames from 'classnames';
import { get } from 'lodash';
import { useWeb3React } from '@web3-react/core';
import BigNumber from 'bignumber.js';

import { BID_STEP, BUY_STEP, TYPE_CHECK_CURRECY } from '@common//constant';
import ApproveModal from '../BuyNow/Approve';
import WalletService from 'services/accounts/WalletService';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectNftifyExchangeAddress } from 'redux/layout/selector';
import { selectCanCoinUseBiconomy, selectCoinDecimal, selectCoinRate, selectTokenAddress } from 'redux/coin/selector';
import { setApproveStatus } from 'redux/home/slice';
import NfitifyModalComponent from 'components/Base/Modal';
import { getConnectorWithHooks, useCheckApproveCurrency } from '@common//customHook';
import PlaceBid from './PlaceBid';
import BidSigning from './BidSigning';
import { makeOfferStart } from 'redux/nft/slice';
import showMessage from '@components//Message';
import { useTranslation } from 'react-i18next';
import { selectShippingInfo } from 'redux/nft/selector';
import { getPhysicalItem, getShippingInfo } from 'utils';
import { selectBCData, selectChainId } from 'redux/preference/selector';
import { selectCurrentWallet } from 'redux/home/selector';
import { getProvider } from 'utils/helpers';

type BidType = {
  visible: boolean;
  toggleModal: any;
  nft: any;
  onSuccess?: any;
};

const ModalBid: FC<BidType> = (props) => {
  const { visible, toggleModal, nft, onSuccess } = props;
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();

  const currentSellOrder = nft?.sellOrder;
  const { isShowModalShipping } = getPhysicalItem(currentSellOrder, nft);
  const currencyKey = currentSellOrder?.currencyKey;
  const currency = currentSellOrder?.currencyName;
  const [currentBid, setCurrentBid] = useState();

  const { account, connector } = useWeb3React();
  const library = getProvider(connector?.provider);
  const formikRef = useRef<any>(null);
  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const coinDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const canCoinUseBiconomy = useAppSelector(selectCanCoinUseBiconomy(currencyKey));
  const bcData = useAppSelector(selectBCData);
  const chainId: number = useAppSelector(selectChainId);

  const shippingInfo = useAppSelector(selectShippingInfo);

  let coinRate = get(currentSellOrder, 'exchangeRate');
  const currentCoinRate = useAppSelector(selectCoinRate(currencyKey));
  if (!coinRate) {
    coinRate = currentCoinRate;
  }

  const [isLoading, setLoading] = useState(false);
  const [bidStep, setBidStep] = useState<any>(BID_STEP.BID);
  const [isLoadingApprove, setIsLoadingApprove] = useState(false);

  //check like modalbuynow
  const { statusApprove, setStatusApprove } = useCheckApproveCurrency(tokenAddress, nftifyExchangeAddress, visible);

  useEffect(() => {
    if (!visible) {
      setBidStep(BID_STEP.BID);
    }
  }, [visible]);

  const callbackError = () => {
    setLoading(false);
    toggleModal();
    setBidStep(BID_STEP.BID);
  };

  const callbackSuccess = () => {
    toggleModal();
    showMessage('success', t('message.S50'));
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
      const { unitPrice } = objectNft.dataForm;
      const creator = objectNft.addressOwner;
      const listingTime = objectNft.listingTime;
      const makeOfferSalt = objectNft.listingTime;
      const shippingData = getShippingInfo(isShowModalShipping, shippingInfo);
      const body = {
        nftifyId,
        sellOrderId,
        storeId,
        price: new BigNumber(unitPrice).toString(),
        totalAmount: new BigNumber(unitPrice).toString(),
        exchangePrice: coinRate,
        quantity: 1,
        metadata: {
          creator,
          hash,
          signature,
          makeOfferSalt,
          listingTime,
          expirationTime: objectNft.expiredTime,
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
    }
    if (signature === TYPE_CHECK_CURRECY.BID) {
      setBidStep(BID_STEP.SIGN);
    } else {
      setLoading(false);
      toggleModal();
      setBidStep(BID_STEP.BID);
    }
  };
  const onBid = async (dataForm: any) => {
    const wallet = new WalletService().getInstance();
    await setLoading(true);
    setCurrentBid(dataForm.bid);
    const data = { quantity: 1, unitPrice: dataForm.bid };
    await wallet.checkCurrency(
      library,
      account,
      data,
      nft,
      nftifyExchangeAddress,
      tokenAddress,
      TYPE_CHECK_CURRECY.BID,
      checkCurrencyCallback,
      coinDecimal,
    );
  };

  const callbackApprove = (data: any) => {
    setIsLoadingApprove(false);
    switch (data) {
      case BUY_STEP.APPROVE_CURRENCY:
        setStatusApprove(true);
        setBidStep(BID_STEP.BID);
        dispatch(setApproveStatus(false));
        break;
      case BUY_STEP.ERROR:
        setBidStep(BID_STEP.BID);
        break;
    }
  };
  const onSubmitApprove = async (values: any) => {
    setIsLoadingApprove(true);
    setBidStep(BID_STEP.APPROVE);
    setCurrentBid(values.bid);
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
      visible={visible}
      handleOnCancel={toggleModal}
      wrapClassName={classNames('header__modal buy-now__modal bid__modal modal-form__vertical')}
      width={545}
      showIconClose={bidStep === BID_STEP.BID}
      destroyOnClose
    >
      {bidStep === BID_STEP.BID && (
        <PlaceBid
          isLoading={isLoading}
          isLoadingApprove={isLoadingApprove}
          onSubmit={onBid}
          onSubmitApprove={onSubmitApprove}
          coinRate={coinRate}
          currentResellOrderItem={currentSellOrder}
          formikRef={formikRef}
          nft={nft}
          statusApprove={statusApprove}
        />
      )}
      {bidStep === BID_STEP.SIGN && <BidSigning amount={currentBid} currency={currency} />}
      {bidStep === BID_STEP.APPROVE && <ApproveModal currencyKey={currencyKey} />}
    </NfitifyModalComponent>
  );
};

export default ModalBid;
