import { useTranslation } from 'next-i18next';
import { Col, Row, Typography } from 'antd';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FC, useCallback, useEffect, useState } from 'react';
import { END } from 'redux-saga';
import nookies from 'nookies';
import cx from 'classnames';
import { useRouter } from 'next/router';
import { wrapper } from 'redux/configStore';
import { NOT_FOUND, PUBLISH_PASSWORD, SOCKET_EVENT, THEME, NFT_FORMAT } from '@common//constant';
import Layout from '@components//Layout';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { stripHtml, handleRedirectServerSide, handleGetPropsServerSide, getShippingData, getPhysicalItem } from 'utils';
import { useAirdropEvent, useModal, useSocket } from '@common//customHook';
import ConnectWallet from '@components//Header/ConnectWallet';
import NfitifyModalComponent from '@components//Base/Modal';

import { selectAuthenToken } from 'redux/home/selector';
import { selectStoreInfo } from 'redux/preference/selector';
import { getStoreInfoStart } from 'redux/preference/slice';
import NftContentPreview from '@components//pages/nft/NftContent';
import PopupMetamask from 'components/Header/PopupMetamask';
import { WEB_URL } from '@common//constant/url';
import { useWhitelist } from '@common//customHook/resell';
import ShareButton from '@components//ShareButton';

import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import NftExtraInfo from '@components//pages/nft/NftExtraInfo';
import AirDropIcon from 'public/svg/air-drop-icon.svg';
import AirdropCountDown from '@components//pages/airdrop/AirdropCountDown';
import ClaimProgressAirdrop from '@components//pages/airdrop/ClaimProgressAirdrop';
import AirdropEventInfo from '@components//pages/airdrop/AirdropEventInfo';
import { getAirdropDetailStart, updateShippingInfoSuccess } from 'redux/airdrop/slice';
import { selectAirdropDetail } from 'redux/airdrop/selector';
import ModalPhysicalItem from '@components//pages/nft/ModalPhysicalItem';
import ModalClaim from '@components//pages/airdrop/ModalClaim';
import AirdropDetailBtn from '@components//pages/airdrop/AirdropDetailBtn';
import ModalShippingConfirm from '@components//pages/nft/ModalShippingConfirm';
import { selectUserInfo } from 'redux/profile/selector';
import Category from '@components//pages/nft/Category.tsx';
import HelpIconTooltip from '@components//Tooltip/HelpIconTooltip';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';
import { countViewAirdropApi } from 'services/Airdrop';

const { Paragraph } = Typography;

const AirdropEventDetail: FC<any> = ({ id, host }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isVisibleConnectWalletModal, setIsVisibleConnectWalletModal] = useState(false);
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const [visiblePopupMetamask, setVisiblePopupMetamask] = useState(false);
  const [isEthereum, setIsEthereum] = useState(false);
  const airdropData: any = useAppSelector(selectAirdropDetail);
  const {
    categoryName = [],
    seoTitle,
    name,
    seoDescription,
    description,
    imageUrl,
    totalQuantity,
    totalClaimed,
    startDate,
    eventStatus,
    endDate,
    whitelistId,
    claimLimit,
    physicalName,
    physicalImages,
    skipPhysicalItem,
    customPhysicalMessage,
    _id,
  } = airdropData || {};

  const { isUserAbleToBuy } = useWhitelist(whitelistId, _id);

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

  const { visible: visibleModalClaim, onOpenModal: openModalClaim, onCloseModal: closeModalClaim } = useModal(false);

  const token = useAppSelector(selectAuthenToken);
  const { name: storeName, faviconImageUrl } = useAppSelector(selectStoreInfo);

  const isUnlimitDuration = !endDate;

  const { airdropEventStatus, setAirdropEventStatus } = useAirdropEvent({
    eventStatus,
    startDate,
    endDate,
    isUnlimitDuration,
  });

  const isAirdropEnded =
    airdropEventStatus === AIRDROP_EVENT_STATUS.CANCELLED || airdropEventStatus === AIRDROP_EVENT_STATUS.ENDED;

  const fetchAirdropData = () => {
    dispatch(getAirdropDetailStart({ urlCode: id, host }));
  };
  const updateEventStatus = (status: any) => {
    setAirdropEventStatus(status);
    if (status === AUCTION_EVENT_STATUS.ENDED) {
      setTimeout(() => {
        fetchAirdropData();
      }, 5000);
    }
  };
  const accountInfo: any = useAppSelector(selectUserInfo);
  const { hasPhysicalItem, isShowModalShipping, physicalItemInfo } = getPhysicalItem(
    { physicalName, physicalImages, skipPhysicalItem, customPhysicalMessage },
    airdropData,
    true,
  );

  const showModalShipping = () => {
    dispatch(updateShippingInfoSuccess({ agreeToReceive: false, info: {} }));
    openModalShipping();
  };

  const handleActionAtShippingModal = (confirm?: any) => (values: any) => {
    const data = getShippingData(airdropData, accountInfo, values);
    dispatch(updateShippingInfoSuccess({ agreeToReceive: confirm, info: data }));
    closeModalShipping();
    openModalClaim();
  };

  useSocket({
    event: [SOCKET_EVENT.CLAIM_AO],
    handleEvent: (data: any) => {
      const { saleOrderId } = data;
      if (saleOrderId === _id) {
        fetchAirdropData();
      }
    },
    dependences: [_id],
  });

  useEffect(() => {
    if (token && isVisibleConnectWalletModal) {
      toggleConnectWalletModal();
    }
  }, [token]);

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
    if (airdropData === NOT_FOUND) {
      router.replace(WEB_URL.PAGE404);
    }

    if (!window?.ethereum) {
      setIsEthereum(true);
    }
    const countView = async () => {
      await countViewAirdropApi({ urlCode: id, host });
    };
    countView();
  }, []);

  return (
    <Layout
      name={storeName}
      title={seoTitle || `${name ? name + ' | ' : ''} ${storeName}` || ''}
      metaDescription={seoDescription || stripHtml(description) || ''}
      socialImageUrl={imageUrl}
      faviconImageUrl={faviconImageUrl}
      canonicalPath={`${WEB_URL.AIRDROP}/${id}`}
    >
      <div className="nft airdrop-detail">
        <div className="container">
          <Row gutter={[72, 28]} className="nft__information">
            <Col xs={24} lg={12} className="nft-image">
              <NftContentPreview imageUrl={imageUrl} contentUrl={imageUrl} fileType={NFT_FORMAT.IMAGE} />
            </Col>
            <Col xs={24} lg={12} className="column-right nft__information__detail">
              <div>
                <div className="nft__title">
                  <div className="w-100">
                    <div className="airdrop-detail__label">
                      <img src={AirDropIcon} alt="" />
                      {t('airdrop.airdropEvent')}
                    </div>
                    <Paragraph
                      className="title-24"
                      ellipsis={{
                        rows: 2,
                        tooltip: true,
                      }}
                    >
                      {name}
                    </Paragraph>
                  </div>
                  <div className="wrapper center-flex-item social-group">
                    <ShareButton />
                  </div>
                </div>
                <div className="airdrop-detail__desc">
                  <NftExtraInfo
                    hasUnlockableContent={false}
                    hasPhysicalItem={hasPhysicalItem}
                    openModalPhysicalItem={openModalPhysicalItem}
                    className="mr-4"
                  />
                  {claimLimit?.limit && (
                    <>
                      <p className="airdrop-detail__desc__text mr-2">{t('common.limit')}</p>
                      <HelpIconTooltip title={t('airdrop.limitClaimTooltipText', { number: claimLimit?.quantity })} />
                    </>
                  )}
                </div>
                <Category data={categoryName} />
                <div className="nft__information__on-sale">
                  {isAirdropEnded ? (
                    <div className="airdrop-detail__ended-lable">
                      <div className="airdrop-detail__ended-lable__content">{t('airdrop.eventEnded')}</div>
                    </div>
                  ) : (
                    !isUnlimitDuration &&
                    _id && (
                      <AirdropCountDown
                        currentSellOrder={{ startDate, endDate, eventStatus }}
                        updateEventStatus={updateEventStatus}
                        className="mt-4 mb-4"
                      />
                    )
                  )}
                  <ClaimProgressAirdrop totalQuantity={totalQuantity} claimedNumber={totalClaimed} />
                  {!isAirdropEnded && (
                    <div
                      className={cx('airdrop-detail__claim-btn ', {
                        'game-theme__claim-btn': isGameTheme,
                        'common__claim-btn': !isGameTheme,
                      })}
                    >
                      <AirdropDetailBtn
                        data={airdropData}
                        eventStatus={airdropEventStatus}
                        token={token}
                        toggleConnectWalletModal={toggleConnectWalletModal}
                        toggleClaim={isShowModalShipping ? showModalShipping : openModalClaim}
                        isUserAbleToBuy={isUserAbleToBuy}
                      />
                    </div>
                  )}
                </div>
              </div>
            </Col>
          </Row>
          <AirdropEventInfo isGameTheme={isGameTheme} data={airdropData} />
        </div>
      </div>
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

      <ModalPhysicalItem visible={visibleModalPhysicalItem} onCancel={closeModalPhysicalItem} sellOrder={airdropData} />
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

      <ModalClaim visible={visibleModalClaim} onClose={closeModalClaim} isShowModalShipping={isShowModalShipping} />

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
    </Layout>
  );
};

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const { locale = '', params, req, query } = ctx;
  const { role, password } = query || {};
  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const cookieTheme = nookies.get(ctx)[THEME];
  const host = req?.headers?.host;
  store.dispatch(getAirdropDetailStart({ urlCode: params?.id, host }));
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

export default AirdropEventDetail;
