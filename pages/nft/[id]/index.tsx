import { useTranslation } from 'next-i18next';
import { Col, Row, Typography } from 'antd';
import cx from 'classnames';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { END } from 'redux-saga';
import Link from 'next/link';
import nookies from 'nookies';
import { useRouter } from 'next/router';
import { useWeb3React } from '@web3-react/core';
import { wrapper } from 'redux/configStore';
import showMessage from '@components//Message';
import MyTypography from '@components//Typography';
import {
  NOT_FOUND,
  PUBLISH_PASSWORD,
  NFT_RESELL_STATUS,
  SELL_ORDER_STATUS,
  SOCKET_EVENT,
  STEP_CANCEL_RESELL,
  TYPE_OF_ANT_DESIGN,
  SELL_STATUS,
  THEME,
  DEFAULT_LIMIT,
  BUY_METHOD,
  CURRENT_WALLET,
  TRANSFER_NFT_STATUS,
} from '@common//constant';
import Layout from '@components//Layout';
import { getHostStore, useAppDispatch, useAppSelector } from '@common//customHook/store';
import {
  cancelResellTmpStart,
  createResellStart,
  getHiddenContentStart,
  getNFTDetailStart,
  getRecomendNftStart,
  getResellNftDataFailed,
  getResellNftDataStart,
  refreshMetaDataStart,
  updateShippingInfoSuccess,
} from 'redux/nft/slice';
import {
  formatCommaNumber,
  stripHtml,
  handleRedirectServerSide,
  checkOnline,
  handleGetPropsServerSide,
  getShippingData,
  getPhysicalItem,
  getCurrentTime,
} from 'utils';
import { useBidEvent, useModal, useSocket } from '@common//customHook';
import ModalBuyNow from '@components//pages/nft/ModalBuyNow';
import ModalMakeOffer from '@components//pages/nft/ModalMakeOffer';
import ConnectWallet from '@components//Header/ConnectWallet';
import NfitifyModalComponent from '@components//Base/Modal';
import Processing from '@components//pages/nft/Processing';
import {
  selectFirstOwnerNftIsSelling,
  selectHiddenContent,
  selectListBid,
  selectListOffer,
  selectListOwnerNft,
  selectNFT,
  selectRecomendListNFT,
  selectResellDataNft,
} from 'redux/nft/selector';
import { selectAuthenToken } from 'redux/home/selector';
import {
  selectBCData,
  selectChainId,
  selectIsCardanoChain,
  selectIsDeactivateResellProcessing,
  selectIsUnlockResell,
  selectStoreInfo,
} from 'redux/preference/selector';
import { getStoreInfoStart } from 'redux/preference/slice';
import NftContentPreview from '@components//pages/nft/NftContent';
import PopupMetamask from 'components/Header/PopupMetamask';
import WalletService from 'services/accounts/WalletService';
import { selectBicoMetaAddress, selectNftifyExchangeAddress } from 'redux/layout/selector';
import { getStatusNftDetail } from 'redux/layout/slice';
import { selectListCoinOfStore } from 'redux/coin/selector';
import NftInformation from '@components//pages/nft/NftInformation';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import NftDetailButton from '@components//pages/nft/NftDetailButton';
import NftSellingInfo from '@components//pages/nft/NftSellingInfo';
import ModalResell from 'components/pages/nft/ModalResell';
import ModalTransfer from '@components//pages/nft/ModalTransfer';
import ModalApproveToken from '@components//pages/nft/ModalResell/ModalApproveToken';
import ModalSignResell from '@components//pages/nft/ModalResell/ModalSignResell';
import ModalTransferringNft from '@components//pages/nft/ModalTransfer/ModalTransferring';
import {
  useStatusCheckApproveToken,
  useStatusCheckApproveTokenTransferBico,
  useWhitelist,
} from '@common//customHook/resell';
import { getCoinData } from 'utils/resell';
import ModalCancellingResell from '@components//pages/nft/ModalResell/ModalCancellingResell';
import ShareButton from '@components//ShareButton';
import ResellButton from '@components//pages/nft/ResellButton';
import useListOffer from '@components//pages/nft/NftSellingInfo/useListOffer';
import useListOwner from '@components//pages/nft/NftSellingInfo/useListOwner';
import EllipsisText from '@components//EllipsisText';
import ModalProcessing from '@components//pages/nft/ModalTransfer/ModalProcessing';
import { FINISH_STATUS } from '@common//constant';
import { STEP_TRANSFER_NFT } from '@common//constant';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import BidInfo from '@components//pages/nft/Bid/BidInfo';
import BidTable from '@components//pages/nft/Bid/BidTable';
import RenderOnSalePrice from '@components//pages/nft/RenderOnSalePrice';
import ModalBid from '@components//pages/nft/ModalBid';
import { AUCTION_EVENT_STATUS, SELL_ORDER_TYPE } from '@common//constant/auction';
import useListBid from '@components//pages/nft/Bid/BidTable/useListBid';
import ModalPhysicalItem from '@components//pages/nft/ModalPhysicalItem';
import { selectUserInfo } from 'redux/profile/selector';
import ModalShippingConfirm from '@components//pages/nft/ModalShippingConfirm';
import NftExtraInfo from '@components//pages/nft/NftExtraInfo';
import RecomendNftSlide from '@components//pages/nft/RecomendNftSlide';
import Views from '@components//Views';
import DOMPurify from 'isomorphic-dompurify';
import { checkUseBiconomy } from 'utils/biconomy';
import RefreshButton from '@components//RefreshButton';
import Category from '@components//pages/nft/Category.tsx';
import { find, get, isEmpty } from 'lodash';
import { checkStatusTransferApi, countViewsNftAPI, transferNFTAPI, updateResellTempApi } from 'services/NFT';
import ModalListingNftCardano from '@components//pages/nft/ModalResell/ModalListingNftCardano';
import {
  checkCollateral,
  convertStringToHex,
  getAndEnableNamiService,
  getDatumFromData,
  getPriceData,
  handleCancelCardano,
} from 'utils/cardano';
import { bytesToHex, getTtl, getTxBuilder, hexToBytes } from 'utils/coreUtilCardano';
import LoaderNami from 'services/NamiWalletService/loaderNami';
import {
  DEFAULT_FEE_BUY_CARDANO,
  DEFAULT_FEE_CANCEL_CARDANO,
  LOCK_AMOUNT_PUT_ON_SALE,
} from '@common//constant/cardano';
import NftOriginLinkButton from '@components//pages/nft/NftOriginLinkButton';
import { getProvider } from 'utils/helpers';
import FinishModal from '@components//pages/nft/BuyNow/Finish';
import classNames from 'classnames';
import { selectIsDarkmode } from '@components//Header/selector';

const { Title, Paragraph, Text } = Typography;

const TYPE_APPROVE = {
  TRANSFER: 'TRANSFER',
  RESELL: 'RESELL',
};

const NFTPage: FC<any> = ({ id, host, role, password }) => {
  console.log('🚀 ~ host: nft detail', host);
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { account, chainId, connector } = useWeb3React();
  const library = getProvider(connector?.provider);

  const [isMakeOfferVisible, setIsMakeOfferVisible] = useState(false);
  const [isBuyNowVisible, setIsBuyNowVisible] = useState(false);
  const [isProcessingModalOpen, setIsProcessingModalOpen] = useState(false);
  const [isVisibleConnectWalletModal, setIsVisibleConnectWalletModal] = useState(false);
  const [isSellOrderProcessing, setIsSellOrderProcessing] = useState(false);
  const [visiblePopupMetamask, setVisiblePopupMetamask] = useState(false);
  const [isEthereum, setIsEthereum] = useState(false);
  const [clickableContent, setClickableContent] = useState(false);
  const [showResellBtn, setShowResellBtn] = useState(false);
  const [showTransferBtn, setShowTransferBtn] = useState(false);
  const [showCancelResellBtn, setShowCancelResellBtn] = useState(false);
  const [listResellOrderIdProcessing, setListResellOrderIdProcessing] = useState<any>([]);
  const [transferTransactionStatus, setTransferTransactionStatus] = useState(FINISH_STATUS.PROCESSING);
  const [transferTransactionHash, setTransferTransactionHash] = useState('');
  const [typeApprove, setTypeApprove] = useState<any>();
  const {
    visible: visibleModalListing,
    onOpenModal: onOpenModalListing,
    onCloseModal: onCloseModalListing,
  } = useModal(false);

  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const accountInfo: any = useAppSelector(selectUserInfo);
  const bcData = useAppSelector(selectBCData);
  const bicoMetaAddress = useAppSelector(selectBicoMetaAddress);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const storeNetworkType = useAppSelector(selectChainId);
  const storeInfo = useAppSelector(selectStoreInfo);
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const isWeb2TransferNFT = CURRENT_WALLET.WEB2 === currentWallet;
  const isDarkMode = useAppSelector(selectIsDarkmode);
  const useBiconomy = checkUseBiconomy(bcData);

  const {
    visible: visibleModalResell,
    onOpenModal: onOpenModalResell,
    onCloseModal: onCloseModalResell,
  } = useModal(false);
  const { visible: visibleModalSign, onOpenModal: onOpenModalSign, onCloseModal: onCloseModalSign } = useModal(false);
  const {
    visible: visibleModalApproveToken,
    onOpenModal: onOpenModalApproveToken,
    onCloseModal: onCloseModalApproveToken,
  } = useModal(false);
  const {
    visible: visibleModalCancellingResell,
    onOpenModal: onOpenModalCancellingResell,
    onCloseModal: onCloseModalCancellingResell,
  } = useModal(false);

  const {
    visible: visibleModalTransfer,
    onOpenModal: onOpenModalTransfer,
    onCloseModal: onCloseModalTransfer,
  } = useModal(false);

  const {
    visible: visibleModalPhysicalItem,
    onOpenModal: openModalPhysicalItem,
    onCloseModal: closeModalPhysicalItem,
  } = useModal(false);

  const {
    visible: visibleModalShipping,
    onOpenModal: openModalShipping,
    onCloseModal: closeModalShipping,
  } = useModal(false);

  const {
    visible: visibleModalSufficientWeb2,
    onOpenModal: openModalSufficientWeb2,
    onCloseModal: closeModalSufficientWeb2,
  } = useModal(false);

  const [buyType, setBuyType] = useState<any>(null);

  const showModalShipping = (buyType: string) => () => {
    dispatch(updateShippingInfoSuccess({ agreeToReceive: false, info: {} }));
    openModalShipping();
    setBuyType(buyType);
  };

  const handleActionAtShippingModal = (confirm?: any) => (values: any) => {
    const data = getShippingData(nft?.sellOrder, accountInfo, values);
    dispatch(updateShippingInfoSuccess({ agreeToReceive: confirm, info: data }));
    closeModalShipping();
    if (buyType === BUY_METHOD.BUY_NOW) {
      return toggleBuyNow(true, true);
    }
    if (buyType === BUY_METHOD.MAKE_OFFER) {
      return toggleMakeOffer(true);
    }
    toggleModalBid();
  };

  const [visibleModalBid, setVisibleModalBid] = useState(false);
  const [currentResellItem, setCurrentResellItem] = useState<any>();

  const formikResellModalRef = useRef<any>();
  const formikResellModalValueRef = useRef<any>();
  const formikTransferModalRef = useRef<any>();
  const formikTransferModalValueRef = useRef<any>();

  const nft = useAppSelector(selectNFT(id));
  const nftId = nft?._id;
  const token = useAppSelector(selectAuthenToken);
  const { name: storeName, faviconImageUrl } = useAppSelector(selectStoreInfo);
  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const listCoinOfStore = useAppSelector(selectListCoinOfStore);
  const isUnlockResell = useAppSelector(selectIsUnlockResell);
  const isDeactivateResellProcessing = useAppSelector(selectIsDeactivateResellProcessing);
  const firstOwnerNftIsSelling = useAppSelector(selectFirstOwnerNftIsSelling(nftId));
  const { searchLimit: searchLimitOffer } = useAppSelector(selectListOffer);
  const { searchLimit: searchLimitOwner = 10, records: listOwnerData } = useAppSelector(selectListOwnerNft(nftId));
  const { searchLimit: searchLimitBid } = useAppSelector(selectListBid);
  const [stepTransfer, setStepTransfer] = useState<any>();
  const [transferId, setTransferId] = useState<string>('');
  const [internalTxIdTransfer, setInternalTxId] = useState<any>();
  const { onFetchListOffer } = useListOffer(nft);
  const { onFetchListOwner } = useListOwner(nftId);
  const { onFetchListBid } = useListBid(nft);

  const { rank, isImportedNft, originNftLink } = nft || {};
  let currentSellOrder = nft?.sellOrder;

  let useResellInsteadDefault = false;
  const { onAirdrop, sellOrderResell, onBurnRedeem } = nft;

  if (nft?.status !== SELL_ORDER_STATUS.ON_SALE || onAirdrop || onBurnRedeem) {
    if (isUnlockResell && firstOwnerNftIsSelling) {
      currentSellOrder = firstOwnerNftIsSelling?.nftOrderResell;
      useResellInsteadDefault = true;
    }
  }
  const { whitelistId } = currentSellOrder || {};
  const { hasPhysicalItem, isShowModalShipping, physicalItemInfo } = getPhysicalItem(currentSellOrder, nft);

  const hiddenContent = useAppSelector(selectHiddenContent);
  const resellDataNft = useAppSelector(selectResellDataNft(nftId));
  const recomendNftList = useAppSelector(selectRecomendListNFT);

  const { isUserAbleToBuy, hideBuyButton } = useWhitelist(whitelistId, nftId);

  const { statusApproveToken, setStatusApproveToken } = useStatusCheckApproveToken({
    nft,
    library,
    account,
    nftifyExchangeAddress,
    resellDataNft,
    chainId,
  });

  const { statusApproveTokenTransferBico, setStatusApproveTokenTransferBico } = useStatusCheckApproveTokenTransferBico({
    nft,
    library,
    account,
    nftifyExchangeAddress,
    chainId,
    useBiconomy,
  });

  const wallet = new WalletService().getInstance();

  const storeId = nft?.storeId;
  const isNftOnsale = nft?.sellStatus === SELL_STATUS.ON_SALE;

  const { bidEventStatus, setBidEventStatus } = useBidEvent(currentSellOrder);
  const isOnAuction =
    isNftOnsale &&
    currentSellOrder?.type === SELL_ORDER_TYPE.TIME_AUCTION &&
    bidEventStatus !== AUCTION_EVENT_STATUS.ENDED;

  const fetchNftData = () => {
    dispatch(getNFTDetailStart({ urlCode: id, host }));
  };
  const updateEventStatus = (status: any) => {
    setBidEventStatus(status);
    if (status === AUCTION_EVENT_STATUS.SELECTING) {
      setTimeout(() => {
        fetchNftData();
      }, 5000);
    }
  };

  const getHiddenContent = () => {
    if (nft?.unlockableContentMode && token) {
      dispatch(
        getHiddenContentStart({
          nftifyId: nft?._id,
          callback: () => {
            setClickableContent(true);
          },
        }),
      );
    }
  };

  const getResellDataNft = () => {
    if (token) {
      dispatch(getResellNftDataStart({ nftId }));
    }
  };

  useSocket({
    event: [SOCKET_EVENT.LISTING_NFT_CARDANO_SUCCESS],
    handleEvent: (data: any) => {
      const { nftId: nftIdSocket, storeId: storeIdData } = data;
      if (nftIdSocket === nftId && storeId === storeIdData) {
        dispatch(getNFTDetailStart({ urlCode: id, host }));
        getResellDataNft();
        onFetchListOwner(searchLimitOwner + 1);
        onCloseModalListing();
        showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S76');
      }
    },
  });

  useSocket({
    event: [SOCKET_EVENT.ACCEPT_OFFER, SOCKET_EVENT.BUY_NFT, SOCKET_EVENT.CANCEL_SELL_ORDER],
    handleEvent: (data: any) => {
      const { saleOrderId } = data;
      if (nft?.sellOrder?.sellOrderId === saleOrderId) {
        dispatch(getNFTDetailStart({ urlCode: id, host }));
        getHiddenContent();
        getResellDataNft();
        onFetchListOwner(searchLimitOwner + 1 || DEFAULT_LIMIT);
      }
    },
    dependences: [nft, host, searchLimitOwner],
    nonAuthen: true,
  });

  const callbackBuy = () => {
    dispatch(getNFTDetailStart({ urlCode: id, host }));
    getHiddenContent();
    getResellDataNft();
    onFetchListOwner(searchLimitOwner + 1 || DEFAULT_LIMIT);
  };

  useSocket({
    event: [SOCKET_EVENT.TRANSFER_NFT],
    handleEvent: (data: any) => {
      console.log('🚀 ~ data:', data);
      const { nftId: transferedNftId, storeId: transferedNftStoreId } = data;
      if (nftId === transferedNftId && storeId === transferedNftStoreId) {
        dispatch(getNFTDetailStart({ urlCode: id, host }));
        getHiddenContent();
        getResellDataNft();
        onFetchListOwner(searchLimitOwner + 1);
        setTransferTransactionStatus(FINISH_STATUS.SUCCESS);
        setTransferTransactionHash(data?.txId);
      }
    },
    dependences: [nft, host, searchLimitOwner],
    nonAuthen: true,
  });

  useSocket({
    event: [SOCKET_EVENT.MAKE_OFFER],
    handleEvent: (data: any) => {
      const { saleOrderId: saleOrderIdSocket } = data;
      if (
        saleOrderIdSocket === currentSellOrder?.sellOrderId &&
        currentSellOrder?.type === SELL_ORDER_TYPE.TIME_AUCTION
      ) {
        onFetchListBid(searchLimitBid + 1);
        // TODO: change to only update on redux
        dispatch(getNFTDetailStart({ urlCode: id, host }));
      }
    },
    dependences: [nft, host, searchLimitBid, currentSellOrder],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.CANCEL_SELL_ORDER_PROCESSING,
    handleEvent: (data: any) => {
      const { saleOrderId } = data;

      if (nft?.sellOrder?.sellOrderId === saleOrderId) {
        setIsBuyNowVisible(false);
        setIsMakeOfferVisible(false);
        setIsSellOrderProcessing(true);
      }
    },
    dependences: [nft],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.DEACTIVE_FEATURE,
    handleEvent: (data: any) => {
      if (storeId === data?.storeId) {
        dispatch(
          getStoreInfoStart({
            host,
            query: {
              role,
              password,
            },
          }),
        );
        dispatch(getNFTDetailStart({ urlCode: id, host }));
      }
    },
    dependences: [host, role, password, id, storeId],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.DEACTIVE_FEATURE_PROCESSING,
    handleEvent: (data: any) => {
      if (storeId === data?.storeId) {
        dispatch(
          getStoreInfoStart({
            host,
            query: {
              role,
              password,
            },
          }),
        );
      }
    },
    dependences: [host, role, password, storeId],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.CANCEL_RESELL_ORDER_SUCCESS,
    handleEvent: (data: any) => {
      const { nftId: nftIdSocket, nftOrderResellId: nftOrderResellIdSocket } = data;
      if (nftIdSocket === nftId) {
        dispatch(getNFTDetailStart({ urlCode: id, host }));
        getResellDataNft();
        onFetchListOwner(searchLimitOwner + 1);
        onCloseModalCancellingResell();
        setListResellOrderIdProcessing((prevState: any) =>
          prevState.filter((item: any) => item !== nftOrderResellIdSocket),
        );
      }
    },
    dependences: [nftId, host, searchLimitOwner],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.BUY_RESELL,
    handleEvent: (data: any) => {
      const { nftId: nftIdSocket } = data;
      if (nftIdSocket === nftId) {
        dispatch(getNFTDetailStart({ urlCode: id, host }));
        getHiddenContent();
        getResellDataNft();
        onFetchListOwner(searchLimitOwner + 1);
      }
    },
    dependences: [nftId, host, searchLimitOwner],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.CANCEL_RESELL_ORDER_PROCESSING,
    handleEvent: (data: any) => {
      const { nftId: nftIdSocket, nftOrderResellId: nftOrderResellIdSocket } = data;
      if (nftIdSocket === nftId) {
        setListResellOrderIdProcessing((prevState: any) => [...prevState, nftOrderResellIdSocket]);
      }
    },
    dependences: [nftId],
    nonAuthen: true,
  });

  useEffect(() => {
    if (nft === NOT_FOUND) {
      router.replace(handleDynamicUrl(storeInfo?.domain, WEB_URL.PAGE404));
    }
    if (nft?.sellOrder?.status == SELL_ORDER_STATUS.CANCEL_PROCESSING) {
      setIsBuyNowVisible(false);
      setIsMakeOfferVisible(false);
      setIsSellOrderProcessing(true);
    } else {
      setIsSellOrderProcessing(false);
    }
  }, [nft]);

  useEffect(() => {
    if (token && isVisibleConnectWalletModal) {
      toggleConnectWalletModal();
    }
    if (token && visibleModalResell) {
      onCloseModalResell();
    }
    if (token && visibleModalCancellingResell) {
      onCloseModalCancellingResell();
    }
  }, [token]);

  useEffect(() => {
    if (token && nftId) {
      getResellDataNft();
    }
    if (!token && nftId) {
      // clear data for case logout
      dispatch(getResellNftDataFailed({ nftId }));
    }
  }, [token, nftId]);

  useEffect(() => {
    setShowResellBtn(true);
    if (resellDataNft.numberOfCopies > 0) {
      setShowTransferBtn(true);
    }
    if (resellDataNft.numberOfCopies <= 0) {
      setShowTransferBtn(false);
    }
    if (resellDataNft.status === NFT_RESELL_STATUS.NOT_FOR_SALE && resellDataNft.numberOfCopies > 0) {
      setShowResellBtn(true);
      setShowCancelResellBtn(false);
    } else if (resellDataNft.status === NFT_RESELL_STATUS.ONSALE) {
      setShowResellBtn(false);
      setShowCancelResellBtn(true);
    } else {
      setShowResellBtn(false);
      setShowCancelResellBtn(false);
    }
  }, [resellDataNft]);

  const toggleMakeOffer = useCallback(
    (status: boolean) => {
      if (isSellOrderProcessing) {
        setIsProcessingModalOpen(true);
        return;
      }
      setIsMakeOfferVisible((prevState) => status ?? !prevState);
    },
    [isMakeOfferVisible, isSellOrderProcessing],
  );
  const toggleBuyNow = async (status: boolean, skipCheckOwner?: boolean) => {
    if (isCardanoChain && !isBuyNowVisible) {
      const haveCollateral = await checkCollateral(DEFAULT_FEE_BUY_CARDANO);
      if (!haveCollateral) {
        return;
      }
    }
    if (!isBuyNowVisible && useResellInsteadDefault && firstOwnerNftIsSelling) {
      if (
        listResellOrderIdProcessing.includes(firstOwnerNftIsSelling?.nftOrderResell?._id) ||
        isDeactivateResellProcessing
      ) {
        return setIsProcessingModalOpen(true);
      }
      if (!skipCheckOwner && firstOwnerNftIsSelling.networkAddress?.toLowerCase() === account?.toLowerCase()) {
        return showMessage(TYPE_OF_ANT_DESIGN.ERROR, t('resell.ownResellItemWarning'));
      }
    }
    if (isSellOrderProcessing) {
      setIsProcessingModalOpen(true);
      return;
    }
    setIsBuyNowVisible((prevState) => status ?? !prevState);
  };

  useEffect(() => {
    if (!isBuyNowVisible) {
      setCurrentResellItem(null);
    }
  }, [isBuyNowVisible]);

  const toggleBuyNowFromResell = (newCurrentItemResell: any) => () => {
    const newCurrentItemResellOrderId = newCurrentItemResell?.nftOrderResell?._id;
    if (listResellOrderIdProcessing.includes(newCurrentItemResellOrderId) || isDeactivateResellProcessing) {
      return setIsProcessingModalOpen(true);
    }
    if (newCurrentItemResell?.networkAddress?.toLowerCase() === account?.toLowerCase()) {
      return showMessage(TYPE_OF_ANT_DESIGN.ERROR, t('resell.ownResellItemWarning'));
    }
    setCurrentResellItem(newCurrentItemResell);
    toggleBuyNow(true, true);
  };

  const toggleProcessingModal = useCallback(() => {
    setIsProcessingModalOpen(false);
  }, [isProcessingModalOpen]);

  const toggleConnectWalletModal = useCallback(() => {
    setIsVisibleConnectWalletModal((prevState) => !prevState);
  }, [isVisibleConnectWalletModal]);

  const hideConnectWalletModal = useCallback(() => {
    setIsVisibleConnectWalletModal(false);
  }, [isVisibleConnectWalletModal]);

  const callbackApproveToken = () => {
    onOpenModalResell();
    onCloseModalApproveToken();
  };

  const onApproveToken = (values: any) => {
    setTypeApprove(TYPE_APPROVE.RESELL);
    onOpenModalApproveToken();
    onCloseModalResell();
    formikResellModalValueRef.current = values;
    wallet.approveToken({
      nft,
      currentAccount: account,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
      callbackSuccess: () => {
        callbackApproveToken();
        setStatusApproveTokenTransferBico(true);
        setStatusApproveToken(true);
        formikResellModalRef?.current?.setValues(formikResellModalValueRef.current);
      },
      callbackError: (err: any) => {
        console.log(`err`, err);
        callbackApproveToken();
        setStatusApproveToken(false);
        formikResellModalRef?.current?.setValues(formikResellModalValueRef.current);
      },
      bcData,
      chainId,
    });
  };
  const onApproveTokenTransferBico = (values: any) => {
    setTypeApprove(TYPE_APPROVE.TRANSFER);
    onOpenModalApproveToken();
    onCloseModalTransfer();
    formikTransferModalValueRef.current = values;
    wallet.approveToken({
      nft,
      currentAccount: account,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
      callbackSuccess: () => {
        onCloseModalApproveToken();
        onOpenModalTransfer();
        setStatusApproveTokenTransferBico(true);
        setStatusApproveToken(true);
        formikTransferModalRef?.current?.setValues(formikTransferModalValueRef.current);
      },
      callbackError: (err: any) => {
        console.log(`err`, err);
        onCloseModalApproveToken();
        onOpenModalTransfer();
        setStatusApproveTokenTransferBico(false);
        formikTransferModalRef?.current?.setValues(formikTransferModalValueRef.current);
      },
      bcData,
      chainId,
    });
  };

  const onMakeOfferSuccess = () => {
    onFetchListOffer(searchLimitOffer + 1);
  };

  const showPopupMetamaskModal = () => {
    setVisiblePopupMetamask(true);
  };

  const hidePopupMetamaskModal = () => {
    setVisiblePopupMetamask(false);
  };

  const lockNftInContract = async (values: any, response: any) => {
    const { price, cryptoUnit: currencyKey } = values;
    const coinData = getCoinData({ listCoinOfStore, currencyKey });
    const decimal = coinData?.decimal;

    try {
      const sellOrderId = get(response, 'data._id');
      const serviceFee = get(response, 'data.fee');
      const { priceServiceFee, priceRoyaltyFee, priceForSeller } = getPriceData({
        sellOrderPrice: price,
        coinDecimal: decimal,
        serviceFee,
        royaltyFee: nft.royaltyFee,
      });
      const cardanoWalletAdmin = get(response, 'data.metadata.walletAdmin');
      const cardanoContractAddress = get(response, 'data.metadata.cardanoContractAddress');

      const txBuilder = getTxBuilder();
      const { namiService } = await getAndEnableNamiService();
      const cardanoApi = namiService.NamiEnabled;
      const hexInputUtxos = await cardanoApi.getUtxos();
      const CardanoWasm = LoaderNami.Cardano;
      const txInputsBuilder = CardanoWasm.TxInputsBuilder.new();
      for (let i = 0; i < hexInputUtxos.length; i++) {
        const wasmUtxo = CardanoWasm.TransactionUnspentOutput.from_bytes(hexToBytes(hexInputUtxos[i]));
        txInputsBuilder.add_input(wasmUtxo.output().address(), wasmUtxo.input(), wasmUtxo.output().amount());
      }
      txBuilder.set_inputs(txInputsBuilder);
      const plutusScriptAddress = CardanoWasm.Address.from_bech32(cardanoContractAddress);
      const addressHex = Buffer.from((await cardanoApi.getUsedAddresses())[0], 'hex');
      const addressBench = CardanoWasm.BaseAddress.from_address(CardanoWasm.Address.from_bytes(addressHex))
        ?.to_address()
        ?.to_bech32();
      const { tokenId } = nft;
      const nftPolicy = nft.collection.contractAddress;
      const assetVal = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(LOCK_AMOUNT_PUT_ON_SALE.toString()));
      const assetMA = CardanoWasm.MultiAsset.new();
      const asset = CardanoWasm.Assets.new();

      asset.insert(
        CardanoWasm.AssetName.new(hexToBytes(convertStringToHex(tokenId))),
        CardanoWasm.BigNum.from_str('1'),
      );
      assetMA.insert(CardanoWasm.ScriptHash.from_bytes(hexToBytes(nftPolicy)), asset);

      assetVal.set_multiasset(assetMA);

      const datum = getDatumFromData({
        sellOrderId,
        priceForSeller,
        priceServiceFee,
        priceRoyaltyFee,
        seller: addressBench,
        walletAdmin: cardanoWalletAdmin,
        creator: nft.creator,
      });

      const datumHash = CardanoWasm.hash_plutus_data(datum);
      const outputToScript = CardanoWasm.TransactionOutput.new(plutusScriptAddress, assetVal);
      outputToScript.set_data_hash(datumHash);
      txBuilder.add_output(outputToScript);

      const ttl = getTtl();
      const ttlStart = ttl - 10000; // can buy nft after this slot
      txBuilder.set_validity_start_interval_bignum(CardanoWasm.BigNum.from_str(ttlStart.toString())); // nft can mint after ttlStart from policy
      const hexChangeAddress = await cardanoApi.getChangeAddress();
      const shelleyChangeAddress = CardanoWasm.Address.from_bytes(hexToBytes(hexChangeAddress));
      txBuilder.add_change_if_needed(shelleyChangeAddress);

      const unsignedTransactionHex = bytesToHex(txBuilder.build_tx().to_bytes());
      const tx = CardanoWasm.Transaction.from_bytes(hexToBytes(unsignedTransactionHex));
      for (let i = 0; i < tx.body().outputs().len(); i++) {
        console.log(tx.body().outputs().get(i).data_hash());
      }
      const witnessSetHex = await cardanoApi.signTx(unsignedTransactionHex);
      const witnessSet = CardanoWasm.TransactionWitnessSet.from_bytes(hexToBytes(witnessSetHex));
      const transaction = CardanoWasm.Transaction.new(tx.body(), witnessSet, tx.auxiliary_data());

      // find the output that outputs to script and we will store it
      const plutusInfo: any = {
        utxo_id: '',
        tx_hash: '',
        tx_index: '0',
        receiver: cardanoContractAddress,
        amount: '',
        datum: null,
        assets: [],
      };
      for (let i = 0; i < tx.body().outputs().len(); i++) {
        console.log(tx.body().outputs().get(i).data_hash());
        if (tx.body().outputs().get(i).address().to_bech32() == cardanoContractAddress) {
          plutusInfo.tx_index = String(i);
          plutusInfo.amount = tx.body().outputs().get(i).amount().coin().to_str();
        }
      }
      // We have no backend, so we'll just store the transaction locally
      plutusInfo.datum = datum;
      plutusInfo.tx_hash = Buffer.from(CardanoWasm.hash_transaction(tx.body()).to_bytes()).toString('hex');
      plutusInfo.utxo_id =
        Buffer.from(CardanoWasm.hash_transaction(tx.body()).to_bytes()).toString('hex') + plutusInfo.tx_index;

      const transactionHex = bytesToHex(transaction.to_bytes());
      // setPlutusDataState(plutusInfo);
      // setSignedTxAlerts("Send To Script", transactionHex)
      const txId = await cardanoApi.submitTx(transactionHex);
      console.log('txId :>> ', txId);

      const res = await updateResellTempApi(
        {
          txIdPutOnSale: txId,
          orderResellId: sellOrderId,
        },
        storeNetworkType,
      );
    } catch (e) {
      console.log('e :>> ', e);
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E151');
      onCloseModalListing();
    }
  };

  const callbackCreateResellSucess = (values: any) => (response: any) => {
    if (isCardanoChain) {
      lockNftInContract(values, response);
      return;
    }
    getResellDataNft();
    onCloseModalSign();
    onFetchListOwner(searchLimitOwner + 1);
    dispatch(getNFTDetailStart({ urlCode: id, host }));
  };

  const onCreateResell = ({
    signResell,
    values,
    resellOrderSalt,
    hashResell,
  }: {
    signResell: string;
    values: any;
    hashResell: any;
    resellOrderSalt: string;
  }) => {
    dispatch(
      createResellStart({
        signResell,
        resellOrderSalt,
        resellDataNft,
        hashResell,
        values,
        nft,
        account,
        callbackSuccess: callbackCreateResellSucess(values),
        callbackError: () => {
          onCloseModalSign();
          onCloseModalListing();
        },
        notShowMessage: isCardanoChain,
      }),
    );
  };

  const onSubmitResell = (values: any) => {
    const coinData = getCoinData({ listCoinOfStore, currencyKey: values?.cryptoUnit });

    if (isCardanoChain) {
      onOpenModalListing();
      onCloseModalResell();

      onCreateResell({ signResell: '', values, resellOrderSalt: getCurrentTime(), hashResell: '' });
      return;
    }

    // resell data
    onOpenModalSign();
    onCloseModalResell();
    wallet.signResell({
      library,
      creator: account,
      callbackError: (e: any) => {
        console.log(`e`, e);
        onCloseModalSign();
      },
      callbackSuccess: ({
        signResell,
        resellOrderSalt,
        hashResell,
      }: {
        signResell: string;
        resellOrderSalt: string;
        hashResell: string;
      }) => {
        onCreateResell({ signResell, values, resellOrderSalt, hashResell });
      },
      nft,
      resellOrderData: values,
      coinDecimal: coinData?.decimal,
      tokenAddress: coinData?.tokenId,
    });
  };

  const onWeb2Transfer = async (values: any) => {
    setStepTransfer(STEP_TRANSFER_NFT.PROCESSING);
    // setTransferTransactionStatus(FINISH_STATUS.PROCESSING);
    onCloseModalTransfer();

    const response = await transferNFTAPI({
      collectionId: nft?.collection?.collectionId,
      nftifyId: nft?._id,
      tokenId: nft?.tokenId,
      amount: +values.quantity,
      toAddress: values.walletAddress,
    });
    if (response?.meta?.code === 0) {
      // setStepTransfer(STEP_TRANSFER_NFT.PROCESSING);
      // getResellDataNft();
      setInternalTxId(response?.data?.internalTxId);
      setTransferId(response?.data?.id);
    } else {
      setTransferTransactionStatus(FINISH_STATUS.ERROR);
    }
  };

  useSocket({
    event: SOCKET_EVENT.TRANFER_WEB2_ERROR,
    handleEvent: (data: any) => {
      if (data?.internalTxId == internalTxIdTransfer) {
        // showMessage(TYPE_OF_ANT_DESIGN.ERROR, t('message.E35'));
        openModalSufficientWeb2();
        onCloseModalProcessing();
      }
    },
    dependences: [currentWallet, account, internalTxIdTransfer],
    nonAuthen: true,
  });

  useEffect(() => {
    if (transferId) {
      const interval = setInterval(async () => {
        const res = await checkStatusTransferApi(transferId);
        if (res?.meta?.code === 0) {
          const handleEvent = () => {
            dispatch(getNFTDetailStart({ urlCode: id, host }));
            getHiddenContent();
            getResellDataNft();
            onFetchListOwner(searchLimitOwner + 1);
            setTransferTransactionStatus(FINISH_STATUS.SUCCESS);
            setTransferTransactionHash(transferTransactionHash);
            setTransferId('');
          };
          const handleEventError = (errorMess: any) => {
            dispatch(getNFTDetailStart({ urlCode: id, host }));
            getHiddenContent();
            getResellDataNft();
            onFetchListOwner(searchLimitOwner + 1);
            showMessage(TYPE_OF_ANT_DESIGN.ERROR, errorMess);
            setTransferTransactionHash('');
            onCloseModalProcessing();
            setTransferId('');
          };
          if (res?.data?.status === TRANSFER_NFT_STATUS.COMPLETED) {
            handleEvent();
          }
          if (res?.data?.status === TRANSFER_NFT_STATUS.NO_SUFFICIENT) {
            handleEventError(t('message.E45'));
          }
          if (res?.data?.status === TRANSFER_NFT_STATUS.FAILED) {
            handleEventError(t('message.E132'));
          }
        }
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [transferId]);

  const onSubmitTransfer = (value: any) => {
    const { quantity, walletAddress: transferAddress } = value;
    onCloseModalTransfer();
    setStepTransfer(STEP_TRANSFER_NFT.TRANSFERRING);
    wallet.transferNft({
      library,
      collectionContractAddress: nft?.collection?.contractAddress,
      creator: account,
      transferAddress: transferAddress.trim(),
      quantity,
      tokenIdDecimal: nft.tokenIdDecimal,
      type: nft.type,
      reject: () => {
        setStepTransfer(false);
        setTransferTransactionHash('');
      },
      callback: async ({ status, transactionHash }: { status: any; transactionHash: any }) => {
        if (status === FINISH_STATUS.PROCESSING) {
          setStepTransfer(STEP_TRANSFER_NFT.PROCESSING);
          setTransferTransactionHash(transactionHash);
          if (transactionHash) {
            const res = await transferNFTAPI({
              collectionId: nft?.collection?.collectionId,
              nftifyId: nft?._id,
              tokenId: nft?.tokenId,
              amount: quantity,
              toAddress: transferAddress.trim(),
              txId: transactionHash,
            });
            if (res?.meta?.code === 0) {
              setTransferId(res?.data?.id);
            }
          }
        }
        if (status === FINISH_STATUS.SUCCESS) {
          // setTransferTransactionStatus(FINISH_STATUS.SUCCESS);
          // if (transactionHash) {
          //   transferNFTAPI({
          //     collectionId: nft?.collection?.collectionId,
          //     nftifyId: nft?._id,
          //     tokenId: nft?.tokenId,
          //     amount: quantity,
          //     toAddress: transferAddress.trim(),
          //     txId: transactionHash,
          //   });
          // }
        }
        if (status === FINISH_STATUS.ERROR) {
          setTransferTransactionStatus(FINISH_STATUS.ERROR);
        }
      },
      bcData,
      bicoMetaAddress,
      nftifyExchangeAddress,
      chainId,
    });
  };

  useEffect(() => {
    if (!window?.ethereum) {
      setIsEthereum(true);
    }
    dispatch(getStatusNftDetail(true));
    return () => {
      dispatch(getStatusNftDetail(false));
    };
  }, []);

  const {
    visible: visibleModalContent,
    setVisible: setVisibleModalContent,
    onCloseModal: onCloseModalContent,
  } = useModal();
  const openContentModal = () => {
    if (clickableContent) {
      hiddenContent && setVisibleModalContent(true);
    }
  };
  useEffect(() => {
    getHiddenContent();
  }, [nft?.unlockableContentMode, token]);

  useEffect(() => {
    dispatch(getRecomendNftStart({ collectionId: nft?.collection?.collectionId, nftId }));
    const countView = async () => {
      await countViewsNftAPI({ urlCode: id, host });
    };
    countView();
  }, []);
  const callbackCancelResell = ({
    step,
    txId,
    resellOrderId,
  }: {
    step: string;
    txId?: string;
    resellOrderId?: string;
  }) => {
    switch (step) {
      case STEP_CANCEL_RESELL.PROCESSING:
        dispatch(cancelResellTmpStart({ resellOrderId, txId }));
        break;
      case STEP_CANCEL_RESELL.SUCCESS:
        onCloseModalCancellingResell();
        if (isCardanoChain) {
          showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S77');
        }
      case STEP_CANCEL_RESELL.FAIL:
        onCloseModalCancellingResell();
        break;
    }
  };
  const onConfirmCancelResell = async () => {
    if (!checkOnline()) {
      return showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E35');
    }
    if (isCardanoChain) {
      const haveCollateral = await checkCollateral(DEFAULT_FEE_CANCEL_CARDANO);
      if (!haveCollateral) {
        return;
      }
    }

    onOpenModalCancellingResell();
    const resellOrderData = resellDataNft?.nftOrderResell || {};
    const coinData = getCoinData({ listCoinOfStore, currencyKey: resellOrderData.currencyKey });
    const coinDecimal = coinData?.decimal;
    if (!isCardanoChain) {
      wallet.cancelResell({
        library,
        nft,
        resellOrderData,
        nftifyExchangeAddress,
        creator: account,
        callback: callbackCancelResell,
        coinDecimal: coinDecimal,
        tokenAddress: coinData?.tokenId,
        chainId,
        bcData,
        bicoMetaAddress,
      });
      return;
    }
    const txId = await handleCancelCardano(resellOrderData, coinDecimal, nft);
    if (txId) {
      dispatch(
        cancelResellTmpStart({
          resellOrderId: resellOrderData?._id,
          txId,
          callbackSuccess: () => {
            onCloseModalCancellingResell();
            dispatch(getNFTDetailStart({ urlCode: id, host }));
            getResellDataNft();
            onFetchListOwner(searchLimitOwner + 1);
          },
        }),
      );
    } else {
      onCloseModalCancellingResell();
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E152');
    }
  };

  const onCloseModalProcessing = () => {
    setStepTransfer(false);
    setTransferTransactionStatus(FINISH_STATUS.PROCESSING);
    setTransferTransactionHash('');
  };
  const toggleModalBid = () => {
    setVisibleModalBid(!visibleModalBid);
  };

  const onRefreshMetaData = () => {
    isImportedNft
      ? dispatch(
          refreshMetaDataStart({
            storeId,
            nftId,
            callbackSuccess: () => {
              dispatch(getNFTDetailStart({ urlCode: id, host }));
            },
          }),
        )
      : showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, 'message.S68');
  };

  return (
    <Layout
      name={storeName}
      title={nft?.seoTitle || `${nft?.name ? nft?.name + ' | ' : ''} ${storeName}` || ''}
      metaDescription={nft?.seoDescription || stripHtml(nft?.description) || ''}
      socialImageUrl={nft?.imageUrl}
      faviconImageUrl={faviconImageUrl}
      canonicalPath={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.NFT}/${id}`)}
    >
      <ResellButton
        isUnlockResell={isUnlockResell}
        showResellBtn={showResellBtn}
        showTransferBtn={isCardanoChain ? false : showTransferBtn}
        showCancelResellBtn={showCancelResellBtn}
        onOpenModalResell={onOpenModalResell}
        onOpenModalTranfer={onOpenModalTransfer}
        onCancelResell={onConfirmCancelResell}
        resellDataNft={resellDataNft}
        isDeactivateResellProcessing={isDeactivateResellProcessing}
        setIsProcessingModalOpen={setIsProcessingModalOpen}
        whitelistId={whitelistId}
        isUserAbleToBuy={isUserAbleToBuy}
        hideBuyButton={hideBuyButton}
        endLockDate={
          find(listOwnerData, {
            nftId,
          })?.endLockDate
        }
      />
      <div className="nft">
        <div className="container">
          <Row gutter={[72, originNftLink ? 50 : 28]} className="nft__information">
            <Col xs={24} lg={12} className="nft-image">
              <NftContentPreview imageUrl={nft?.imageUrl} contentUrl={nft?.contentUrl} fileType={nft?.fileType} />
              <NftOriginLinkButton originNftLink={originNftLink} />
            </Col>
            <Col
              xs={24}
              lg={12}
              className={cx('column-right nft__information__detail', {
                'nft__information__detail--with-view-link ': !!originNftLink,
              })}
            >
              <div>
                <div className="nft__title">
                  <Paragraph className="title-24 nft__title__name" ellipsis={{ rows: 2, tooltip: true }}>
                    {nft?.name}
                  </Paragraph>
                  <div className="wrapper center-flex-item social-group">
                    <Views views={nft?.views} />
                    {!isCardanoChain && (
                      <RefreshButton onClick={onRefreshMetaData} tooltips={t('nft_detail.refreshMetaData')} />
                    )}
                    <ShareButton />
                  </div>
                </div>
                <NftExtraInfo
                  hasUnlockableContent={nft?.unlockableContentMode}
                  hasPhysicalItem={hasPhysicalItem}
                  openModalPhysicalItem={openModalPhysicalItem}
                  clickableContent={clickableContent}
                  openModalUnlockableContent={openContentModal}
                  rank={rank}
                />

                <Category data={nft?.categoriesId} />

                <div className="nft__information__on-sale">
                  <>
                    <Link
                      href={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.COLLECTION}/${nft?.collection?.urlCode}`)}
                    >
                      <a>
                        <Row align="middle" className="nft__collection" wrap={false}>
                          <Col className="nft__collection__img">
                            <img src={nft?.collection?.logoUrl} alt="" />
                          </Col>
                          <Col className="nft__collection__wrapper">
                            <p className="nft__collection__title">{t('common.collection')}</p>
                            <EllipsisText text={nft?.collection?.name} className="nft__collection__name" />
                          </Col>
                        </Row>
                      </a>
                    </Link>
                    <div className="nft__information__edition-container">
                      <Row>
                        <Col>
                          <MyTypography type="body2 edition with-dot">
                            {isNftOnsale
                              ? t('nft_detail.text_edition', {
                                  available: formatCommaNumber(nft?.edition),
                                  total: formatCommaNumber(nft?.numberOfCopies),
                                })
                              : t('nft_detail.text_edition', {
                                  available: null,
                                  total: formatCommaNumber(nft?.numberOfCopies),
                                })}
                          </MyTypography>
                        </Col>
                        <Col>
                          <MyTypography type="body2 edition">
                            {nft?.royaltyFee}% {t('nft_detail.royalities')}
                          </MyTypography>
                        </Col>
                      </Row>
                    </div>
                    {isOnAuction && (
                      <BidInfo
                        currentSellOrder={currentSellOrder}
                        fetchData={fetchNftData}
                        updateEventStatus={updateEventStatus}
                      />
                    )}
                    {onAirdrop && isEmpty(sellOrderResell) && (
                      <Text className="list__comming-soon list__comming-soon--on-airdrop mb-4">
                        {t('airdrop.onAirdrop')}
                      </Text>
                    )}
                    {onBurnRedeem && isEmpty(sellOrderResell) && (
                      <Text className="list__comming-soon list__comming-soon--on-airdrop mb-4">
                        {t('redeem.onBurnRedeem')}
                      </Text>
                    )}
                    {!((onAirdrop || onBurnRedeem) && isEmpty(sellOrderResell)) && !isOnAuction && isNftOnsale && (
                      <RenderOnSalePrice currentSellOrder={listOwnerData?.[0]?.nftOrderResell} />
                    )}
                  </>
                </div>
              </div>
              <NftDetailButton
                nft={nft}
                token={token}
                toggleBuyNow={isShowModalShipping ? showModalShipping(BUY_METHOD.BUY_NOW) : toggleBuyNow}
                toggleConnectWalletModal={toggleConnectWalletModal}
                toggleMakeOffer={isShowModalShipping ? showModalShipping(BUY_METHOD.MAKE_OFFER) : toggleMakeOffer}
                isUnlockResell={isUnlockResell}
                firstOwnerNftIsSelling={firstOwnerNftIsSelling}
                toggleBid={isShowModalShipping ? showModalShipping(BUY_METHOD.BID) : toggleModalBid}
                bidEventStatus={bidEventStatus}
                isUserAbleToBuy={isUserAbleToBuy}
                hideBuyButton={hideBuyButton}
                isCardanoChain={isCardanoChain}
              />
              {isOnAuction ? (
                <BidTable nft={nft} />
              ) : (
                <NftSellingInfo
                  nft={nft}
                  token={token}
                  toggleBuyNowFromResell={toggleBuyNowFromResell}
                  toggleConnectWalletModal={toggleConnectWalletModal}
                  useResellInsteadDefault={useResellInsteadDefault}
                  isCardanoChain={isCardanoChain}
                />
              )}
              {/* ))} */}
            </Col>
          </Row>
          <NftInformation nft={nft} />
        </div>
        {!!recomendNftList?.length && <RecomendNftSlide list={recomendNftList} />}
      </div>
      {currentWallet && (
        <ModalBuyNow
          isVisible={isBuyNowVisible}
          toggleModal={toggleBuyNow}
          nft={nft}
          // for case store owner not sell but owner sell
          currentResellOrderItem={
            currentResellItem?.nftOrderResell ||
            (nft?.status !== SELL_ORDER_STATUS.ON_SALE && isUnlockResell && firstOwnerNftIsSelling?.nftOrderResell) ||
            ((onAirdrop || onBurnRedeem) && currentSellOrder)
          }
          currentWallet={currentWallet}
          callBack={callbackBuy}
        />
      )}

      <ModalMakeOffer
        isVisible={isMakeOfferVisible}
        toggleModal={toggleMakeOffer}
        nft={nft}
        onSuccess={onMakeOfferSuccess}
      />

      {isVisibleConnectWalletModal && (
        <NfitifyModalComponent
          visible={isVisibleConnectWalletModal}
          handleOnCancel={toggleConnectWalletModal}
          wrapClassName="header__modal connect-wallet"
          width={545}
        >
          <ConnectWallet
            onHideModal={hideConnectWalletModal}
            showPopupMetamaskModal={showPopupMetamaskModal}
            hidePopupMetamaskModal={hidePopupMetamaskModal}
          />
        </NfitifyModalComponent>
      )}

      <NfitifyModalComponent
        showIconClose={isEthereum}
        visible={visiblePopupMetamask}
        handleOnCancel={hidePopupMetamaskModal}
        wrapClassName="header__modal"
        width={545}
        destroyOnClose
      >
        <PopupMetamask />
      </NfitifyModalComponent>

      <NfitifyModalComponent
        visible={visibleModalContent}
        handleOnCancel={onCloseModalContent}
        wrapClassName="header__modal"
        width={545}
      >
        <div className="connect_wallet modal__hidden-content">
          <Title className="title">{t('nft_detail.unlockableContentCap')}</Title>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(hiddenContent || ''),
            }}
            className="desc nft__unlockable__content "
          />
        </div>
      </NfitifyModalComponent>
      <ModalPhysicalItem
        visible={visibleModalPhysicalItem}
        onCancel={closeModalPhysicalItem}
        sellOrder={nft?.sellOrder}
      />
      {visibleModalShipping && (
        <ModalShippingConfirm
          visible={visibleModalShipping}
          onCancel={closeModalShipping}
          onSkip={handleActionAtShippingModal()}
          onConfirm={handleActionAtShippingModal(true)}
          onSave={handleActionAtShippingModal(true)}
          shippingInfo={physicalItemInfo}
        />
      )}

      <ModalResell
        onApproveToken={onApproveToken}
        nft={nft}
        resellDataNft={resellDataNft}
        visibleModalResell={visibleModalResell}
        onCloseModalResell={onCloseModalResell}
        onSubmitResell={onSubmitResell}
        statusApproveToken={statusApproveToken}
        formikResellModalRef={formikResellModalRef}
      />

      <ModalTransfer
        visibleModalTransfer={visibleModalTransfer}
        onSubmitTransfer={onSubmitTransfer}
        onCloseModalTransfer={onCloseModalTransfer}
        account={account}
        resellDataNft={resellDataNft}
        useBiconomy={useBiconomy}
        statusApproveNftBico={statusApproveTokenTransferBico}
        onApproveTokenTransferBico={onApproveTokenTransferBico}
        formikTransferModalRef={formikTransferModalRef}
        onWeb2Transfer={onWeb2Transfer}
      />
      {stepTransfer === STEP_TRANSFER_NFT.TRANSFERRING && (
        <ModalTransferringNft
          onClose={() => {
            setStepTransfer(false);
            setTransferTransactionHash('');
          }}
        />
      )}
      {stepTransfer === STEP_TRANSFER_NFT.PROCESSING && (
        <ModalProcessing
          status={transferTransactionStatus}
          onClose={onCloseModalProcessing}
          transactionHash={transferTransactionHash}
          customText={{
            processing: t('nft_detail.modal_transfer_nft_step_1', { networkName: storeNetworkInfo?.name }),
          }}
          showCustomText={{}}
        />
      )}

      <ModalApproveToken
        visible={visibleModalApproveToken}
        onClose={onCloseModalApproveToken}
        content={
          typeApprove === TYPE_APPROVE.TRANSFER
            ? 'resell.approveAccesNftTransferContent'
            : 'resell.approveAccesNftContent'
        }
      />
      <ModalSignResell visible={visibleModalSign} onClose={onCloseModalSign} />
      <ModalCancellingResell visible={visibleModalCancellingResell} onClose={onCloseModalCancellingResell} />
      <Processing visible={isProcessingModalOpen} handleOnCancel={toggleProcessingModal}></Processing>
      <ModalBid visible={visibleModalBid} toggleModal={toggleModalBid} nft={nft} />
      <ModalListingNftCardano visible={visibleModalListing} onClose={onCloseModalListing} />
      <NfitifyModalComponent
        visible={visibleModalSufficientWeb2}
        handleOnCancel={closeModalSufficientWeb2}
        wrapClassName={classNames('header__modal buy-now__modal modal-form__vertical', {
          'wert-modal': true,
          'dark-modal': isDarkMode,
        })}
        width={545}
        destroyOnClose
      >
        <FinishModal
          status={FINISH_STATUS.ERROR}
          isBox={false}
          customText={{ error: t('nft_detail.sufficient_web2') }}
          showCustomText={{ error: t('nft_detail.sufficient_web2') }}
        />
      </NfitifyModalComponent>
    </Layout>
  );
};

export const getServerSideProps = wrapper.getServerSideProps((store: any) => async (ctx: any) => {
  const { locale = '', params, req, query } = ctx;
  const { role, password } = query || {};
  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const cookieTheme = nookies.get(ctx)[THEME];
  const host = getHostStore(req);
  console.log('🚀 ~ getServerSideProps ~ host nft detail:', host);
  store.dispatch(
    getStoreInfoStart({
      query: {
        role: role || '',
        password: password || publishPassword,
      },
      host,
      callbackSuccess: () => {
        store.dispatch(
          getNFTDetailStart({
            urlCode: params?.id,
            host,
            callbackSuccess: () => {
              store.dispatch(END);
            },
            callbackError: () => {
              store.dispatch(END);
            },
          }),
        );
      },
    }),
  );

  // end the saga
  await store.sagaTask.toPromise();
  const redirect = await handleRedirectServerSide(store, ctx);
  const props = await handleGetPropsServerSide(store, cookieTheme);

  return {
    props: {
      ...props,
      ...params,
      host,
      role: role || '',
      password: password || publishPassword || '',
      ...(await serverSideTranslations(locale, ['common'])),
    },
    ...redirect,
  };
});

export default NFTPage;
