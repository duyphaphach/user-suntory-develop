import { useTranslation } from 'next-i18next';
import { Col, Row, Typography } from 'antd';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FC, useCallback, useEffect, useState } from 'react';
import { END } from 'redux-saga';
import Link from 'next/link';
import nookies from 'nookies';
import { useRouter } from 'next/router';
import { wrapper } from 'redux/configStore';
import MyTypography from '@components//Typography';
import {
  NOT_FOUND,
  PUBLISH_PASSWORD,
  SELL_ORDER_STATUS,
  SOCKET_EVENT,
  THEME,
  SELL_ORDER_STORE_STATUS,
} from '@common//constant';
import Layout from '@components//Layout';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { updateShippingInfoSuccess } from 'redux/nft/slice';
import {
  formatCommaNumber,
  stripHtml,
  handleRedirectServerSide,
  handleGetPropsServerSide,
  getShippingData,
  getPhysicalItem,
} from 'utils';
import { useBidEvent, useModal, useSocket } from '@common//customHook';
import ModalBuyNow from '@components//pages/nft/ModalBuyNow';
import ConnectWallet from '@components//Header/ConnectWallet';
import NfitifyModalComponent from '@components//Base/Modal';
import Processing from '@components//pages/nft/Processing';

import { selectAuthenToken } from 'redux/home/selector';
import { selectStoreInfo } from 'redux/preference/selector';
import { getStoreInfoStart } from 'redux/preference/slice';
import NftContentPreview from '@components//pages/nft/NftContent';
import PopupMetamask from 'components/Header/PopupMetamask';
import NftInformation from '@components//pages/nft/NftInformation';
import { WEB_URL } from '@common//constant/url';
import { useWhitelist } from '@common//customHook/resell';
import ShareButton from '@components//ShareButton';

import EllipsisText from '@components//EllipsisText';

import RenderOnSalePrice from '@components//pages/nft/RenderOnSalePrice';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import ModalPhysicalItem from '@components//pages/nft/ModalPhysicalItem';
import { selectUserInfo } from 'redux/profile/selector';
import ModalShippingConfirm from '@components//pages/nft/ModalShippingConfirm';
import NftExtraInfo from '@components//pages/nft/NftExtraInfo';
import BoxDetailButton from '@components//pages/mystery-box/BoxDetailButton';
import { getBoxEventDetailStart } from 'redux/box/slice';
import { selectEventDetail } from 'redux/box/selector';
import BoxIcon from 'public/svg/box_icon';
import BoxCountDown from '@components//pages/mystery-box/BoxDetailButton/BoxCountDown';
import ResellButton from '@components//pages/nft/ResellButton';
import Category from '@components//pages/nft/Category.tsx';

const { Paragraph } = Typography;

const BoxEventDetail: FC<any> = ({ id }) => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isBuyNowVisible, setIsBuyNowVisible] = useState(false);
  const [isProcessingModalOpen, setIsProcessingModalOpen] = useState(false);
  const [isVisibleConnectWalletModal, setIsVisibleConnectWalletModal] = useState(false);
  const [isSellOrderProcessing, setIsSellOrderProcessing] = useState(false);
  const [visiblePopupMetamask, setVisiblePopupMetamask] = useState(false);
  const [isEthereum, setIsEthereum] = useState(false);

  const accountInfo: any = useAppSelector(selectUserInfo);
  const boxData = useAppSelector(selectEventDetail(id));

  const {
    sellOrder,
    categoryName = [],
    seoTitle,
    name,
    seoDescription,
    description,
    imageUrl,
    contentUrl,
    fileType,
    collection,
    royaltyFee,
    availability,
  } = boxData || {};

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

  const showModalShipping = () => () => {
    dispatch(updateShippingInfoSuccess({ agreeToReceive: false, info: {} }));
    openModalShipping();
  };

  const handleActionAtShippingModal = (confirm?: any) => (values: any) => {
    const data = getShippingData(sellOrder, accountInfo, values);
    dispatch(updateShippingInfoSuccess({ agreeToReceive: confirm, info: data }));
    closeModalShipping();
    toggleBuyNow(true);
  };

  const token = useAppSelector(selectAuthenToken);
  const { name: storeName, faviconImageUrl } = useAppSelector(selectStoreInfo);

  const currentSellOrder = boxData?.sellOrder;

  const { hasPhysicalItem, isShowModalShipping, physicalItemInfo } = getPhysicalItem(currentSellOrder, boxData);

  const { whitelistId, saleQuantity, soldQuantity } = currentSellOrder || {};

  const { isUserAbleToBuy, hideBuyButton } = useWhitelist(whitelistId);

  const isBoxOnsale =
    sellOrder?.status === SELL_ORDER_STORE_STATUS.ACTIVE || sellOrder?.status === SELL_ORDER_STORE_STATUS.BLOCKED;

  const { bidEventStatus, setBidEventStatus } = useBidEvent(currentSellOrder);

  const fetchBoxData = () => {
    dispatch(getBoxEventDetailStart({ id }));
  };
  const updateEventStatus = (status: any) => {
    setBidEventStatus(status);
    if (status === AUCTION_EVENT_STATUS.ENDED) {
      setTimeout(() => {
        fetchBoxData();
      }, 5000);
    }
  };

  useSocket({
    event: [SOCKET_EVENT.BUY_NFT],
    handleEvent: (data: any) => {
      const { saleOrderId } = data;
      if (boxData?.sellOrder?.sellOrderId === saleOrderId) {
        dispatch(getBoxEventDetailStart({ id }));
      }
    },
    dependences: [boxData],
    nonAuthen: true,
  });

  useSocket({
    event: SOCKET_EVENT.CANCEL_SELL_ORDER_PROCESSING,
    handleEvent: (data: any) => {
      const { saleOrderId } = data;

      if (boxData?.sellOrder?.sellOrderId === saleOrderId) {
        setIsBuyNowVisible(false);
        setIsSellOrderProcessing(true);
      }
    },
    dependences: [boxData],
    nonAuthen: true,
  });
  useEffect(() => {
    if (boxData === NOT_FOUND) {
      router.replace(WEB_URL.PAGE404);
    }
    if (boxData?.sellOrder?.status == SELL_ORDER_STATUS.CANCEL_PROCESSING) {
      setIsBuyNowVisible(false);
      setIsSellOrderProcessing(true);
    } else {
      setIsSellOrderProcessing(false);
    }
  }, [boxData]);

  useEffect(() => {
    if (token && isVisibleConnectWalletModal) {
      toggleConnectWalletModal();
    }
  }, [token]);

  const toggleBuyNow = (status: boolean) => {
    if (isSellOrderProcessing) {
      setIsProcessingModalOpen(true);
      return;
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

  const showPopupMetamaskModal = () => {
    setVisiblePopupMetamask(true);
  };

  const hidePopupMetamaskModal = () => {
    setVisiblePopupMetamask(false);
  };

  useEffect(() => {
    if (!window?.ethereum) {
      setIsEthereum(true);
    }
  }, []);

  return (
    <Layout
      name={storeName}
      title={seoTitle || `${name ? name + ' | ' : ''} ${storeName}` || ''}
      metaDescription={seoDescription || stripHtml(description) || ''}
      socialImageUrl={imageUrl}
      faviconImageUrl={faviconImageUrl}
      canonicalPath={`${WEB_URL.BOX_EVENT}/${id}`}
    >
      <ResellButton
        isUnlockResell={false}
        showResellBtn={false}
        showTransferBtn={false}
        showCancelResellBtn={false}
        whitelistId={whitelistId}
        isUserAbleToBuy={isUserAbleToBuy}
        hideBuyButton={hideBuyButton}
      />
      <div className="nft box-detail">
        <div className="container">
          <Row gutter={[72, 28]} className="nft__information">
            <Col xs={24} lg={12} className="nft-image">
              <NftContentPreview imageUrl={imageUrl} contentUrl={contentUrl} fileType={fileType} />
            </Col>
            <Col xs={24} lg={12} className="column-right nft__information__detail">
              <div>
                <div className="nft__title">
                  <Paragraph className="h6 nft__title__name" ellipsis={{ rows: 2, tooltip: true }}>
                    {name}
                  </Paragraph>
                  <div className="wrapper center-flex-item social-group">
                    <ShareButton />
                  </div>
                </div>
                <NftExtraInfo
                  hasUnlockableContent={false}
                  hasPhysicalItem={hasPhysicalItem}
                  openModalPhysicalItem={openModalPhysicalItem}
                />
                <Category data={categoryName} />

                <div className="nft__information__on-sale">
                  <>
                    <Link href={`${WEB_URL.COLLECTION}/${collection?.urlCode}`}>
                      <a>
                        <Row align="middle" className="nft__collection" wrap={false}>
                          <Col className="nft__collection__img">
                            <img src={collection?.logoUrl} alt="" />
                          </Col>
                          <Col className="nft__collection__wrapper">
                            <p className="nft__collection__title">{t('common.collection')}</p>
                            <EllipsisText text={collection?.name} className="nft__collection__name" />
                          </Col>
                        </Row>
                      </a>
                    </Link>
                    <div className="nft__information__edition-container">
                      <Row align="middle">
                        <Col>
                          <div className="body2 edition d-flex ali">
                            <Row align="middle">
                              <span className="mr-2">{t('box.title')}</span>
                              <BoxIcon className="box-detail__box-icon mr-1" /> x
                              {formatCommaNumber(isBoxOnsale ? availability : soldQuantity)}
                              &nbsp;·
                            </Row>
                          </div>
                        </Col>
                        <Col>
                          <MyTypography type="body2 edition">
                            {royaltyFee}% {t('nft_detail.royalities')}
                          </MyTypography>
                        </Col>
                      </Row>
                    </div>
                    {isBoxOnsale && (
                      <>
                        <BoxCountDown
                          currentSellOrder={sellOrder}
                          updateEventStatus={updateEventStatus}
                          className="mt-4 mb-4"
                        />
                        <RenderOnSalePrice currentSellOrder={sellOrder} />
                      </>
                    )}
                  </>
                </div>
              </div>
              <BoxDetailButton
                boxData={boxData}
                token={token}
                toggleBuyNow={isShowModalShipping ? showModalShipping() : toggleBuyNow}
                toggleConnectWalletModal={toggleConnectWalletModal}
                isUserAbleToBuy={isUserAbleToBuy}
                hideBuyButton={hideBuyButton}
                bidEventStatus={bidEventStatus}
                type="event"
              />
              {!isBoxOnsale && <RenderOnSalePrice className="mt-4" currentSellOrder={sellOrder} />}
            </Col>
          </Row>
          <NftInformation nft={boxData} isBox />
        </div>
      </div>
      <ModalBuyNow isVisible={isBuyNowVisible} toggleModal={toggleBuyNow} nft={boxData} isBox />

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

      <ModalPhysicalItem visible={visibleModalPhysicalItem} onCancel={closeModalPhysicalItem} sellOrder={sellOrder} />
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

      <Processing visible={isProcessingModalOpen} handleOnCancel={toggleProcessingModal}></Processing>
    </Layout>
  );
};

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const { locale = '', params, req, query } = ctx;
  const { role, password } = query || {};
  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const cookieTheme = nookies.get(ctx)[THEME];
  const host = req?.headers?.host;
  store.dispatch(getBoxEventDetailStart({ id: params?.id }));
  store.dispatch(
    getStoreInfoStart({
      query: {
        role: role || '',
        password: password || publishPassword,
      },
      host,
    }),
  );
  // end the saga
  store.dispatch(END);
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

export default BoxEventDetail;
