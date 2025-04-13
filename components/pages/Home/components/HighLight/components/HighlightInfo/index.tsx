/* eslint-disable prefer-const */
import { FC, Fragment, useCallback, useEffect, useState, useRef, useMemo } from 'react';
import { Tooltip, Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import cx from 'classnames';
import Link from 'next/link';
import { get, isEmpty } from 'lodash';
import { useWeb3React } from '@web3-react/core';

import { HighlightData } from '../../index';
import NfityButtonComponent from '@components//Base/Button';
import {
  BUY_METHOD,
  COIN,
  CURRENCY_KEY,
  CURRENT_WALLET,
  LANGUAGE,
  SELL_ORDER_STATUS,
  SELL_STATUS,
  SOCKET_EVENT,
} from '@common//constant';
import ModalBuyNow from '@components//pages/nft/ModalBuyNow';
import ModalMakeOffer from '@components//pages/nft/ModalMakeOffer';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import NfitifyModalComponent from 'components/Base/Modal';
import ConnectWallet from '@components//Header/ConnectWallet';
import { selectPreviewMode } from 'redux/preview/selector';
import { useBidEvent, useModal, useSocket } from '@common//customHook';
import Processing from '@components//pages/nft/Processing';
import { formatCommaNumber, getBuyNowButtonStyles, getPhysicalItem, getShippingData } from 'utils';
import DescMoreDetails from '@components//DescMoreDetails';
import { StyledContainer } from '../../index.styled';
import PopupMetamask from 'components/Header/PopupMetamask';
import {
  selectIsCardanoChain,
  selectIsDeactivateResellProcessing,
  selectIsUnlockResell,
  selectIsUnlockTokenCustomize,
  selectStoreInfo,
} from 'redux/preference/selector';
import { buttonSecondary, defaultButton } from '@common//constant/buttonConfig';
import { isNativeToken } from 'utils/helpers';
import { selectListCoinOfStoreActive, selectTokenAddress } from 'redux/coin/selector';
import { checkCurrencyValid } from 'utils/token';
import EllipsisText from '@components//EllipsisText';
import { useWhitelist } from '@common//customHook/resell';
import { AUCTION_EVENT_STATUS, SELL_ORDER_TYPE } from '@common//constant/auction';
import CountDown from '@components//pages/nft/Bid/BidInfo/CountDown';
import ModalBid from '@components//pages/nft/ModalBid';
import RenderOnSalePrice from '@components//pages/nft/RenderOnSalePrice';
import { updateShippingInfoSuccess } from 'redux/nft/slice';
import { FEATURE_KEY } from '@common//constant/subcriptionPlan';
import { useCheckFeatureWithPlan } from '@common//customHook/useSubcriptionPlan';
import { BtnInvalid, ButtonDisabled } from '@components//pages/nft/NftDetailButton/ActionsButton';
import DOMPurify from 'isomorphic-dompurify';
import { selectUserInfo } from 'redux/profile/selector';
import ModalShippingConfirm from '@components//pages/nft/ModalShippingConfirm';
import Text from 'antd/lib/typography/Text';
import { checkCollateral } from 'utils/cardano';
import { DEFAULT_FEE_BUY_CARDANO } from '@common//constant/cardano';
import { useRouter } from 'next/router';
import { handleDynamicUrl } from '@common//constant/url';

const { Title, Paragraph } = Typography;

const BtnBuyInvalid: FC<any> = ({ tooltip, price, currencyName }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const isJpLocale = router.locale === LANGUAGE.JP;
  const buyNowButtonStyles = getBuyNowButtonStyles(true);
  return (
    <Tooltip title={t(tooltip)} placement="top" overlayClassName="button-tooltip">
      <span>
        <NfityButtonComponent data={buyNowButtonStyles} className="prevent-click" disabled>
          <EllipsisText
            text={
              isJpLocale
                ? `${formatCommaNumber(price)} ${currencyName || 'N1'} ${t('home.buy_now')}`
                : `${t('home.buy_now')} ${formatCommaNumber(price)} ${currencyName || 'N1'}`
            }
          />
        </NfityButtonComponent>
      </span>
    </Tooltip>
  );
};

const HighlightInfo: FC<{
  data: HighlightData | null;
  order?: any;
  fetchHighlightData?: any;
  countdownOverlayBgColor?: any;
}> = ({ data, order, fetchHighlightData, countdownOverlayBgColor }) => {
  const store = useAppSelector(selectStoreInfo);

  const MAX_CATEGORY_COUNT = 3;
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isJpLocale = router.locale === LANGUAGE.JP;
  const categoryRef = useRef<HTMLElement>(null);
  const {
    name,
    categoriesId,
    numberOfCopies,
    sellOrder,
    description,
    status,
    urlCode,
    sellOrderResell,
    edition,
    sellStatus,
    _id: nftId,
    isNodata,
    onAirdrop,
    onBurnRedeem,
  } = data as any;

  const { offerMode, sellOrderId, highestBid } = sellOrder || {};
  const { bidEventStatus, setBidEventStatus } = useBidEvent(sellOrder);
  const updateEventStatus = (status: any) => {
    setBidEventStatus(status);
  };
  const [isSellOrderProcessing, setIsSellOrderProcessing] = useState(false);
  const [isProcessingModalOpen, setIsProcessingModalOpen] = useState(false);
  const [visiblePopupMetamask, setVisiblePopupMetamask] = useState(false);
  const [isBuyNowVisible, setIsBuyNowVisible] = useState(false);
  const [isMakeOfferVisible, setIsMakeOfferVisible] = useState(false);
  const [isVisibleConnectWalletModal, setIsVisibleConnectWalletModal] = useState(false);
  const [isCategoryOverflow, setIsCategoryOverflow] = useState(false);
  const [isEthereum, setIsEthereum] = useState(false);
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const { account } = useWeb3React();

  let currentSellOrder = sellOrder;

  const isUnlockResell = useAppSelector(selectIsUnlockResell);
  const isDeactivateResellProcessing = useAppSelector(selectIsDeactivateResellProcessing);
  const isUnlockTokenCustomize = useAppSelector(selectIsUnlockTokenCustomize);
  const listCoinActive = useAppSelector(selectListCoinOfStoreActive);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  let isCurrencyValidSO = checkCurrencyValid({
    currencyKey: sellOrder?.currencyKey,
    listCoinActive,
    isUnlockTokenCustomize,
  });

  const isOnSale = sellStatus === SELL_STATUS.ON_SALE;
  const isOnAuction =
    isOnSale &&
    currentSellOrder?.type === SELL_ORDER_TYPE.TIME_AUCTION &&
    bidEventStatus !== AUCTION_EVENT_STATUS.ENDED;
  const isSoldOut = sellStatus === SELL_STATUS.SOLD_OUT;
  const hasOfferMode = status === SELL_ORDER_STATUS.ON_SALE && offerMode;
  const hasHighestBid = highestBid && highestBid !== '0';

  let useResellInsteadDefault = false;
  if ((status !== SELL_ORDER_STATUS.ON_SALE && isOnSale) || onAirdrop || onBurnRedeem) {
    if (isUnlockResell && sellOrderResell) {
      currentSellOrder = sellOrderResell;
      useResellInsteadDefault = true;
      isCurrencyValidSO = checkCurrencyValid({
        currencyKey: sellOrderResell?.currencyKey,
        listCoinActive,
        isUnlockTokenCustomize,
      });
    }
  }

  const { currencyKey, whitelistId } = currentSellOrder || {};
  const { isUserAbleToBuy, hideBuyButton } = useWhitelist(whitelistId, nftId);

  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));

  const { enableFeature: enableFeatureCustomToken } = useCheckFeatureWithPlan({
    featureKey: FEATURE_KEY.CUSTOM_TOKEN,
    checkBoolean: true,
  });

  const isCurrencyValid = !(enableFeatureCustomToken === false && currencyKey !== COIN.nftify.key) && isCurrencyValidSO;

  const price = currentSellOrder?.price;
  const token = useAppSelector((state) => state.AuthenSlice?.token);
  const previewMode: string = useAppSelector(selectPreviewMode);
  const seller = get(sellOrderResell, 'metadata.seller');
  const disableButtonBuy = status !== SELL_ORDER_STATUS.ON_SALE && seller === account;

  const accountInfo: any = useAppSelector(selectUserInfo);
  const {
    visible: visibleModalShipping,
    onOpenModal: openModalShipping,
    onCloseModal: closeModalShipping,
  } = useModal(false);

  const { isShowModalShipping, physicalItemInfo } = getPhysicalItem(currentSellOrder, data);
  const [buyType, setBuyType] = useState<any>(null);

  const showModalShipping = (buyType: string) => {
    dispatch(updateShippingInfoSuccess({ agreeToReceive: false, info: {} }));
    openModalShipping();
    setBuyType(buyType);
  };

  const handleBuyAction = (type: any) => {
    switch (type) {
      case BUY_METHOD.BUY_NOW: {
        toggleBuyNow(true);
        break;
      }
      case BUY_METHOD.MAKE_OFFER: {
        toggleMakeOffer(true);
        break;
      }
      case BUY_METHOD.BID: {
        toggleModalBid();
        break;
      }
    }
  };

  const handleActionAtShippingModal = (confirm?: any) => (values: any) => {
    const data = getShippingData(sellOrder, accountInfo, values);
    dispatch(updateShippingInfoSuccess({ agreeToReceive: confirm, info: data }));
    closeModalShipping();
    handleBuyAction(buyType);
  };

  const toggleMakeOffer = (status?: boolean) => {
    if (isSellOrderProcessing) {
      setIsProcessingModalOpen(true);
      return;
    }
    setIsMakeOfferVisible((prevState) => status ?? !prevState);
  };

  const toggleBuyNow = async (status: boolean) => {
    if (isSellOrderProcessing) {
      setIsProcessingModalOpen(true);
      return;
    }
    if (isCardanoChain && !isBuyNowVisible) {
      const haveCollateral = await checkCollateral(DEFAULT_FEE_BUY_CARDANO);
      if (!haveCollateral) {
        return;
      }
    }
    if (useResellInsteadDefault && isDeactivateResellProcessing) {
      // case buy from resell and feature is deactivate processing
      return setIsProcessingModalOpen(true);
    }

    setIsBuyNowVisible((prevState) => status ?? !prevState);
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

  const onClickBuyActions = (type: any) => {
    if (!!urlCode && (!token || previewMode)) {
      return toggleConnectWalletModal();
    }
    if (isShowModalShipping) {
      showModalShipping(type);
      return;
    }
    handleBuyAction(type);
  };

  useEffect(() => {
    if (token && isVisibleConnectWalletModal) {
      toggleConnectWalletModal();
    }
  }, [token]);

  useEffect(() => {
    if (data?.sellOrder?.status == SELL_ORDER_STATUS.CANCEL_PROCESSING) {
      setIsBuyNowVisible(false);
      setIsMakeOfferVisible(false);
      setIsSellOrderProcessing(true);
    } else {
      setIsSellOrderProcessing(false);
    }
  }, [data]);

  useSocket({
    event: [SOCKET_EVENT.CANCEL_SELL_ORDER, SOCKET_EVENT.CANCEL_SELL_ORDER_PROCESSING],
    handleEvent: (dataSocket: any) => {
      const { saleOrderId: saleOrderIdSocket, nftId: nftIdSocket, sellOrderId: sellOrderIdSocket } = dataSocket;

      if (sellOrderId === saleOrderIdSocket) {
        setIsBuyNowVisible(false);
        setIsMakeOfferVisible(false);
        setIsSellOrderProcessing(true);
      }

      if (nftIdSocket === nftId || sellOrderId === sellOrderIdSocket || sellOrderId === saleOrderIdSocket) {
        fetchHighlightData();
      }
    },
    dependences: [nftId, sellOrderId],
    nonAuthen: true,
  });

  useSocket({
    event: [SOCKET_EVENT.BUY_RESELL, SOCKET_EVENT.BUY_NFT, SOCKET_EVENT.ACCEPT_OFFER],
    handleEvent: (dataSocket: any) => {
      const { saleOrderId: saleOrderIdSocket, nftId: nftIdSocket, sellOrderId: sellOrderIdSocket } = dataSocket;

      if (nftIdSocket === nftId || sellOrderId === sellOrderIdSocket || sellOrderId === saleOrderIdSocket) {
        fetchHighlightData();
      }
    },
    dependences: [nftId, sellOrderId],
    nonAuthen: true,
  });
  const callbackHighlight = () => {
    fetchHighlightData();
  };

  const checkWidthCategory = () => {
    const ro = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const isCategoryOverflow = entry.target
          ? entry.target.scrollHeight >= entry.target.clientHeight ||
            entry.target.scrollWidth >= entry.target.clientWidth
          : false;
        setIsCategoryOverflow(isCategoryOverflow);
      }
    });

    ro.observe(categoryRef?.current as Element);
  };

  useEffect(() => {
    checkWidthCategory();
    if (!window?.ethereum) {
      setIsEthereum(true);
    }
  }, []);

  const RenderCategory = useMemo(() => {
    let categories, overflowCategories, overflowCategoriesTooltip;
    let overflowIndex;

    if (categoriesId.length > MAX_CATEGORY_COUNT) {
      overflowIndex = MAX_CATEGORY_COUNT - 1;
    } else if (categoriesId === MAX_CATEGORY_COUNT) {
      overflowIndex = MAX_CATEGORY_COUNT;
    }
    categories = categoriesId.slice(0, overflowIndex);
    if (!!overflowIndex) {
      overflowCategories = categoriesId.slice(overflowIndex);
      overflowCategoriesTooltip = overflowCategories.map((category: any) => category.name).join(', ');
    }

    return (
      <>
        {categories?.map((category: any) => (
          <div title={category.name} key={category._id}>
            {category.name}
          </div>
        ))}
        {overflowCategories ? (
          <>
            <div title={overflowCategoriesTooltip}>+{overflowCategories.length}</div>
          </>
        ) : null}
      </>
    );
  }, [categoriesId, isCategoryOverflow]);

  const showPopupMetamaskModal = () => {
    setVisiblePopupMetamask(true);
  };

  const hidePopupMetamaskModal = () => {
    setVisiblePopupMetamask(false);
  };
  const [visibleModalBid, setVisibleModalBid] = useState(false);

  const renderBuyNowButton = () => {
    if (hideBuyButton) {
      return null;
    } else {
      if (onBurnRedeem && isEmpty(sellOrderResell)) {
        return <Text className="highlight__status--airdrop">{t('redeem.onBurnRedeem')}</Text>;
      }

      if (onAirdrop && isEmpty(sellOrderResell)) {
        return <Text className="highlight__status--airdrop">{t('airdrop.onAirdrop')}</Text>;
      }

      if (disableButtonBuy) {
        return (
          <BtnBuyInvalid
            tooltip={'resell.ownResellItemWarning'}
            price={price}
            currencyName={currentSellOrder?.currencyName}
          />
        );
      }
      if (!isCurrencyValid) {
        return (
          <BtnBuyInvalid tooltip={'resell.resellInvalid'} price={price} currencyName={currentSellOrder?.currencyName} />
        );
      }
      if (!isUserAbleToBuy) {
        return (
          <BtnBuyInvalid tooltip={'whitelist.invalid'} price={price} currencyName={currentSellOrder?.currencyName} />
        );
      }

      return (
        <NfityButtonComponent
          handleOnClick={() => !isNodata && onClickBuyActions(BUY_METHOD.BUY_NOW)}
          data={{
            ...defaultButton,
            fontSize: 16,
            fontWeight: 'bold',
          }}
          disabled={currentWallet === CURRENT_WALLET.WEB2 && sellOrder?.currencyKey === CURRENCY_KEY.TETHER_COIN}
        >
          <EllipsisText
            text={
              isJpLocale
                ? `${formatCommaNumber(price)} ${currentSellOrder?.currencyName || 'N1'} ${t('home.buy_now')}`
                : `${t('home.buy_now')} ${formatCommaNumber(price)} ${currentSellOrder?.currencyName || 'N1'}`
            }
          />
        </NfityButtonComponent>
      );
    }
  };
  const toggleModalBid = () => {
    setVisibleModalBid(!visibleModalBid);
  };

  const renderAuctionButton = () => {
    return (
      <>
        <CountDown
          type="common-card"
          currentSellOrder={sellOrder}
          className="highlight-countdown"
          updateEventStatus={updateEventStatus}
          countdownOverlayBgColor={countdownOverlayBgColor}
          showDay={false}
        />
        {bidEventStatus === AUCTION_EVENT_STATUS.LIVE ? (
          <>
            {isCurrencyValid ? (
              <NfityButtonComponent
                handleOnClick={() => onClickBuyActions(BUY_METHOD.BID)}
                data={{
                  ...defaultButton,
                  fontSize: 16,
                }}
              >
                {t('bid.placeBid')}
              </NfityButtonComponent>
            ) : (
              <BtnInvalid text="bid.placeBid" tooltip="resell.resellInvalid" />
            )}
          </>
        ) : (
          <ButtonDisabled text={t('bid.placeBid')} />
        )}
      </>
    );
  };

  return (
    <StyledContainer order={order} className="highlight__info">
      <Link
        href={{
          pathname: handleDynamicUrl(store?.domain, `/nft/${urlCode}`),
        }}
      >
        <a>
          <Tooltip placement="topRight" title={name}>
            <Title level={5} className="highlight__title">
              {name}
            </Title>
          </Tooltip>
        </a>
      </Link>
      {isOnAuction ? (
        <Paragraph className="highlight__price__edition">
          {t(hasHighestBid ? 'bid.highestBid' : 'bid.minimunBid')} 1/1
        </Paragraph>
      ) : (
        <Paragraph className="highlight__price__edition">
          {t('home.edition', {
            left: isOnSale ? formatCommaNumber(edition) : null,
            total: formatCommaNumber(numberOfCopies),
          })}
        </Paragraph>
      )}
      <div ref={categoryRef as any} className="highlight__category">
        {RenderCategory}
      </div>
      {bidEventStatus === AUCTION_EVENT_STATUS.SELECTING && (
        <div className="countdown__end-text">
          💥&nbsp;<span>{t('bid.selectingWinner')}</span>
        </div>
      )}
      {isOnAuction && (
        <>
          <div className="bid-info__des">
            🔥 <span>{t(hasHighestBid ? 'bid.highestBid' : 'bid.minimunBid')}</span>
          </div>
          <RenderOnSalePrice
            className="highlight__info__bid-price"
            currentSellOrder={currentSellOrder}
            price={hasHighestBid ? highestBid : price}
          />
        </>
      )}
      <div className="highlight__read-more">
        <DescMoreDetails
          text={DOMPurify.sanitize(description || '')}
          maxCharacter={200}
          url={urlCode && urlCode}
          viewMoreText="common.moreDetail"
        />
      </div>

      <div
        className={cx(
          'highlight__status',
          isOnSale && !onAirdrop && !onBurnRedeem ? 'highlight__status--available' : 'highlight__status--coming-soon',
          { 'highlight__auction-action': isOnAuction },
        )}
      >
        {!isOnSale ? (
          <div>
            <Paragraph className="highlight__coming-soon">
              {isSoldOut ? t('common.soldOut') : t('common.coming_soon')}
            </Paragraph>
          </div>
        ) : (
          <Fragment>
            {!sellOrderResell && isOnAuction ? renderAuctionButton() : renderBuyNowButton()}
            {/* {!onAirdrop && !onBurnRedeem && !isOnAuction && hasOfferMode && !isNativeToken(tokenAddress) && (
              <>
                {isCurrencyValid ? (
                  <NfityButtonComponent
                    handleOnClick={() => !isNodata && onClickBuyActions(BUY_METHOD.MAKE_OFFER)}
                    data={{ ...buttonSecondary, fontWeight: 'bold', borderColor: 'var(--color_button_line_stroke)' }}
                  >
                    {t('home.make_offer')}
                  </NfityButtonComponent>
                ) : (
                  <BtnInvalid text="home.make_offer" tooltip="resell.resellInvalid" ghostBtn />
                )}
              </>
            )} */}
          </Fragment>
        )}
        {currentWallet && (
          <ModalBuyNow
            isVisible={isBuyNowVisible}
            toggleModal={toggleBuyNow}
            nft={data}
            currentResellOrderItem={status !== SELL_ORDER_STATUS.ON_SALE ? currentSellOrder : undefined}
            currentWallet={currentWallet}
            callBack={callbackHighlight}
          />
        )}
        <ModalMakeOffer isVisible={isMakeOfferVisible} toggleModal={toggleMakeOffer} nft={data} />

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
        <ModalBid visible={visibleModalBid} toggleModal={toggleModalBid} nft={data} onSuccess={fetchHighlightData} />

        <Processing visible={isProcessingModalOpen} handleOnCancel={toggleProcessingModal}></Processing>

        {visibleModalShipping && (
          <ModalShippingConfirm
            visible
            onCancel={closeModalShipping}
            onSkip={handleActionAtShippingModal()}
            onConfirm={handleActionAtShippingModal(true)}
            onSave={handleActionAtShippingModal(true)}
            shippingInfo={physicalItemInfo}
          />
        )}
      </div>
    </StyledContainer>
  );
};

export default HighlightInfo;
