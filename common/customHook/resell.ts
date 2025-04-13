import { selectBuyerContactEmail } from 'redux/profile/selector';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { isEmpty } from 'lodash';
import { useEffect, useState } from 'react';

import WalletService from 'services/accounts/WalletService';
import {
  buyNftByBuyerAPI,
  buyNowFromResellTmpAPI,
  createBuyNftByBuyerAPI,
  createBuyNowFromResellTmpAPI,
  deleteBuyNowFromApi,
  deleteBuyNowFromResellApiTmp,
} from 'services/NFT';
import { verifyWhiteListStart } from 'redux/nft/slice';
import { selectAuthenToken } from 'redux/home/selector';
import { getPurchaseType } from 'utils/box';
import { selectChainId } from 'redux/preference/selector';

interface UseCheckApproveStatusProps {
  nft: any;
  library: any;
  account: any;
  nftifyExchangeAddress: string;
  resellDataNft?: any;
  chainId: any;
  initStatus?: any;
  noCheckResellData?: boolean;
}

export const useStatusCheckApproveToken = ({
  nft,
  library,
  account,
  nftifyExchangeAddress,
  resellDataNft,
  chainId,
  initStatus = false,
  noCheckResellData,
}: UseCheckApproveStatusProps) => {
  const [statusApproveToken, setStatusApproveToken] = useState(initStatus);

  const getStatusCheckApproveToken = async () => {
    const wallet = new WalletService().getInstance();
    const status = await wallet.checkApproveToken({
      nft,
      currentAccount: account,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
    });
    setStatusApproveToken(status);
  };

  useEffect(() => {
    if (account && nft && (!isEmpty(resellDataNft) || noCheckResellData)) {
      getStatusCheckApproveToken();
    }
  }, [account, nft, resellDataNft, chainId]);
  return {
    statusApproveToken,
    setStatusApproveToken,
    getStatusCheckApproveToken,
  };
};

export const useStatusCheckApproveTokenTransferBico = ({
  nft,
  library,
  account,
  nftifyExchangeAddress,
  chainId,
  useBiconomy,
}: {
  nft: any;
  library: any;
  account: any;
  nftifyExchangeAddress: any;
  chainId: any;
  useBiconomy: any;
}) => {
  const [statusApproveToken, setStatusApproveToken] = useState(false);

  const getStatusCheckApproveTokenTransferBico = async () => {
    const wallet = new WalletService().getInstance();
    const status = await wallet.checkApproveToken({
      nft,
      currentAccount: account,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
    });
    setStatusApproveToken(status);
  };

  useEffect(() => {
    if (nft && account && nftifyExchangeAddress && useBiconomy) {
      getStatusCheckApproveTokenTransferBico();
    }
  }, [account, nft, nftifyExchangeAddress, chainId, useBiconomy]);
  return {
    statusApproveTokenTransferBico: statusApproveToken,
    setStatusApproveTokenTransferBico: setStatusApproveToken,
    getStatusCheckApproveTokenTransferBico,
  };
};

export const useBuyNowFromStore = (
  callbackSuccess: (internalTxId: string, dataParams: any) => void,
  callbackFailed: () => void,
  isBox?: boolean,
) => {
  const createBuyNftByBuyer = async (data: any) => {
    try {
      const { chainId, dataParams, sellOrderId, paidAmountFiat, paymentType } = data || {};
      const params = {
        ...dataParams,
        chainId,
        sellOrderId,
        paidAmountFiat,
        paymentType,
        purchaseType: getPurchaseType(isBox),
      };
      const response = await createBuyNftByBuyerAPI(params);
      if (response?.meta?.code === 0) {
        callbackSuccess(response?.data, dataParams);
      } else {
        callbackFailed();
      }
    } catch (e) {
      callbackFailed();
    }
  };

  const deleteBuyNow = async (internalTxId: string) => {
    try {
      await deleteBuyNowFromApi(internalTxId);
    } catch (e) {}
  };

  const buyNftByBuyer = async (data: any) => {
    try {
      const { txId, internalTxId: _id } = data;
      const params = {
        _id,
        txId,
      };

      await buyNftByBuyerAPI(params);
    } catch (e) {}
  };

  return { createBuyNftByBuyer, deleteBuyNow, buyNftByBuyer };
};

export const useBuyNowFromResell = (
  callbackSuccess: (dataSuccess: any, dataParams: any) => void,
  callbackFailed: () => void,
) => {
  const buyerContactEmail = useAppSelector(selectBuyerContactEmail);
  const storeNetworkType = useAppSelector(selectChainId);

  const createBuyNowFromResellTmp = async (data: any) => {
    try {
      const { chainId, dataParams, paidAmountFiat, paymentType } = data;
      const params = {
        ...dataParams,
        chainId,
        buyerEmail: buyerContactEmail,
        paidAmountFiat,
        paymentType,
      };

      const response = await createBuyNowFromResellTmpAPI(params, storeNetworkType);
      if (response?.meta?.code === 0) {
        callbackSuccess(response?.data?.result, dataParams);
      } else {
        callbackFailed();
      }
    } catch (e) {
      callbackFailed();
    }
  };

  const buyNowFromResellTmp = async (data: any) => {
    try {
      const { txId, internalTxId: _id } = data;

      const params = {
        _id,
        txId,
      };

      await buyNowFromResellTmpAPI(params);
    } catch (e) {}
  };

  const deleteBuyNowFromResellTmpSaga = async (internalTxId: string) => {
    try {
      await deleteBuyNowFromResellApiTmp(internalTxId);
    } catch (e) {}
  };

  return { createBuyNowFromResellTmp, deleteBuyNowFromResellTmpSaga, buyNowFromResellTmp };
};

export const useWhitelist = (whitelistId: any, nftId?: string) => {
  const dispatch = useAppDispatch();

  const [isUserAbleToBuy, setIsUserAbleToBuy] = useState(true);
  const [hideBuyButton, setHideBuyButton] = useState(true);
  const userToken = useAppSelector(selectAuthenToken);

  useEffect(() => {
    if (userToken) {
      if (whitelistId) {
        setHideBuyButton(true);

        dispatch(
          verifyWhiteListStart({
            data: { id: whitelistId, nftId },
            callbackSuccess: (data: any) => {
              const { result } = data || {};
              setIsUserAbleToBuy(result);
              setHideBuyButton(false);
            },
            callbackError: () => {
              //Has whitelist but die API verify => Not allow anyone to buy until verify success
              setIsUserAbleToBuy(false);
              setHideBuyButton(false);
            },
          }),
        );
      } else {
        //No whitelist, show Buy now button like normal
        setIsUserAbleToBuy(true);
        setHideBuyButton(false);
      }
    } else {
      //If user hasn't login yet, show Buy now button to open Metamask/WalletConnect modal
      setIsUserAbleToBuy(true);
      setHideBuyButton(false);
    }
  }, [whitelistId, userToken]);

  if (!whitelistId) {
    return { isUserAbleToBuy: true, hideBuyButton };
  }

  return { isUserAbleToBuy, hideBuyButton };
};
