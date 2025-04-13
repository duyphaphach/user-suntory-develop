import { useTranslation } from 'next-i18next';
import { Col, Row, Typography } from 'antd';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FC, useEffect, useState } from 'react';
import { END } from 'redux-saga';
import nookies from 'nookies';
import cx from 'classnames';
import { wrapper } from 'redux/configStore';
import { PUBLISH_PASSWORD, SOCKET_EVENT, THEME, NFT_FORMAT } from '@common//constant';
import Layout from '@components//Layout';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { stripHtml, handleRedirectServerSide, handleGetPropsServerSide } from 'utils';
import { useModal, useSocket } from '@common//customHook';
import ConnectWallet from '@components//Header/ConnectWallet';
import Modal from '@components//Base/Modal';
import { selectAuthenToken } from 'redux/home/selector';
import { selectStoreInfo } from 'redux/preference/selector';
import { getStoreInfoStart } from 'redux/preference/slice';
import NftContentPreview from '@components//pages/nft/NftContent';
import PopupMetamask from 'components/Header/PopupMetamask';
import { WEB_URL } from '@common//constant/url';
import { useWhitelist } from '@common//customHook/resell';
import ShareButton from '@components//ShareButton';
import Category from '@components//pages/nft/Category.tsx';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { getBurnRedeemDetailStart } from 'redux/burn-redeem/slice';
import { selectBurnRedeemDetail } from 'redux/burn-redeem/selector';
import { NOTFOUND } from 'dns';
import { BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';
import BurnRedeemEventInfo from '@components//pages/burn-redeem/BurnRedeemEventInfo';
import BurnRedeemDetailBtn from '@components//pages/burn-redeem/components/BurnRedeemDetailBtn.tsx';
import BurnRedeemClaimProgress from '@components//pages/burn-redeem/components/BurnRedeemClaimProgress.tsx';
import BurnRedeemCountdown from '@components//pages/burn-redeem/components/BurnRedeemCountdown';
import ModalBurnToRedeem from '@components//pages/burn-redeem/components/ModalBurnToRedeem';
import IconFire from 'public/svg/burn_redeem_activity';
import { countViewBurnRedeemApi } from 'services/BurnRedeem';

const { Paragraph } = Typography;

const BurnRedeemEventDetail: FC<any> = ({ id, host }) => {
  const { t } = useTranslation('common');

  const dispatch = useAppDispatch();

  const token = useAppSelector(selectAuthenToken);
  const { name: storeName, faviconImageUrl } = useAppSelector(selectStoreInfo);

  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;

  const {
    visible: isVisibleConnectWalletModal,
    onToggleModal: onToggleConnectWalletModal,
    onCloseModal: onCloseConnectWalletModal,
  } = useModal();
  const {
    visible: visiblePopupMetamask,
    onOpenModal: onOpenPopupMetamask,
    onCloseModal: onClosePopupMetamask,
  } = useModal();
  const { visible: visibleModalClaim, onOpenModal: openModalClaim, onCloseModal: closeModalClaim } = useModal(false);

  const burnRedeemData = useAppSelector(selectBurnRedeemDetail);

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
    burnNfts,
    _id,
  } = burnRedeemData || {};
  const isUnlimitedDuration = !endDate;

  const [burnRedeemEventStatus, setBurnRedeemEventStatus] = useState(eventStatus);
  const isBurnRedeemEnded = [BURN_REDEEM_STATUS.ENDED, BURN_REDEEM_STATUS.CANCELLED].includes(burnRedeemEventStatus);

  const { isUserAbleToBuy } = useWhitelist(whitelistId);

  useEffect(() => {
    if (eventStatus) {
      const currentTime = Date.now();
      const startTime = new Date(startDate).getTime();
      const endTime = new Date(endDate).getTime();

      if ([BURN_REDEEM_STATUS.ENDED, BURN_REDEEM_STATUS.CANCELLED].includes(eventStatus)) {
        setBurnRedeemEventStatus(BURN_REDEEM_STATUS.ENDED);
        return;
      }

      if (isUnlimitedDuration) {
        if (currentTime > startTime) {
          setBurnRedeemEventStatus(BURN_REDEEM_STATUS.LIVE);
          return;
        }
        if (currentTime > endTime) {
          setBurnRedeemEventStatus(BURN_REDEEM_STATUS.ENDED);
          return;
        }
      } else {
        if (endTime > currentTime && currentTime > startTime) {
          setBurnRedeemEventStatus(BURN_REDEEM_STATUS.LIVE);
          return;
        } else {
          setBurnRedeemEventStatus(BURN_REDEEM_STATUS.COMING_SOON);
        }
      }
    }
  }, [startDate, endDate, eventStatus]);

  const fetchBurnRedeemData = () => {
    dispatch(getBurnRedeemDetailStart({ urlCode: id, host }));
  };

  const updateEventStatus = (status: any) => {
    setBurnRedeemEventStatus(status);

    if (status === BURN_REDEEM_STATUS.ENDED) {
      fetchBurnRedeemData();
    }
  };

  const countView = async () => {
    await countViewBurnRedeemApi({ urlCode: id, host });
  };

  useSocket({
    event: [SOCKET_EVENT.BURN_REDEEM],
    handleEvent: (data: any) => {
      const { saleOrderId } = data;
      if (saleOrderId === _id) {
        fetchBurnRedeemData();
      }
    },
    dependences: [_id],
  });

  useSocket({
    event: [SOCKET_EVENT.BUY_NFT, SOCKET_EVENT.BUY_RESELL],
    handleEvent: (data: any) => {
      const { nftId } = data;
      if (burnNfts?.some((nft: any) => nft?._id === nftId)) {
        fetchBurnRedeemData();
      }
    },
    dependences: [_id],
  });

  useEffect(() => {
    if (token && isVisibleConnectWalletModal) {
      onToggleConnectWalletModal();
    }

    closeModalClaim();
    fetchBurnRedeemData();
  }, [token]);

  useEffect(() => {
    countView();
  }, []);

  return (
    <Layout
      name={storeName}
      title={seoTitle || `${name ? name + ' | ' : ''} ${storeName}` || ''}
      metaDescription={seoDescription || stripHtml(description) || ''}
      socialImageUrl={imageUrl}
      faviconImageUrl={faviconImageUrl}
      canonicalPath={`${WEB_URL.BURN_REDEEM}/${id}`}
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
                      <IconFire />
                      {t('redeem.burnRedeemEvent')}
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
                <Category data={categoryName} />
                {_id && (
                  <div className="nft__information__on-sale">
                    {isBurnRedeemEnded ? (
                      <div className="airdrop-detail__ended-lable">
                        <div className="airdrop-detail__ended-lable__content">{t('airdrop.eventEnded')}</div>
                      </div>
                    ) : (
                      !isUnlimitedDuration && (
                        <BurnRedeemCountdown
                          currentSellOrder={{ startDate, endDate, eventStatus }}
                          updateEventStatus={updateEventStatus}
                          className="mt-4 mb-4"
                        />
                      )
                    )}
                    <BurnRedeemClaimProgress totalQuantity={totalQuantity} claimedNumber={totalClaimed} />
                    {!isBurnRedeemEnded && (
                      <div
                        className={cx('airdrop-detail__claim-btn ', {
                          'game-theme__claim-btn': isGameTheme,
                          'common__claim-btn': !isGameTheme,
                        })}
                      >
                        <BurnRedeemDetailBtn
                          eventStatus={burnRedeemEventStatus}
                          token={token}
                          toggleConnectWalletModal={onToggleConnectWalletModal}
                          toggleClaim={openModalClaim}
                          isUserAbleToBuy={isUserAbleToBuy}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Col>
          </Row>
          <BurnRedeemEventInfo isGameTheme={isGameTheme} data={burnRedeemData} />
        </div>
      </div>
      {isVisibleConnectWalletModal && (
        <Modal
          visible={isVisibleConnectWalletModal}
          handleOnCancel={onToggleConnectWalletModal}
          wrapClassName="header__modal connect-wallet"
          width={545}
        >
          <ConnectWallet
            onHideModal={onCloseConnectWalletModal}
            showPopupMetamaskModal={onOpenPopupMetamask}
            hidePopupMetamaskModal={onClosePopupMetamask}
          />
        </Modal>
      )}

      <Modal
        showIconClose={typeof window !== 'undefined' && !window?.ethereum}
        visible={visiblePopupMetamask}
        handleOnCancel={onClosePopupMetamask}
        wrapClassName="header__modal"
        width={545}
        destroyOnClose
      >
        <PopupMetamask />
      </Modal>
      {visibleModalClaim && <ModalBurnToRedeem visible={visibleModalClaim} onClose={closeModalClaim} />}
    </Layout>
  );
};

export const getServerSideProps = wrapper.getServerSideProps((store) => async (ctx) => {
  const { locale = '', params, req, query } = ctx;
  const { role = '', password } = query || {};

  const publishPassword = nookies.get(ctx)[PUBLISH_PASSWORD];
  const cookieTheme = nookies.get(ctx)[THEME];
  const host = req?.headers?.host;

  store.dispatch(
    getStoreInfoStart({
      query: {
        role,
        password: password || publishPassword,
      },
      host,
    }),
  );
  store.dispatch(getBurnRedeemDetailStart({ urlCode: params?.id, host }));

  // end the saga
  store.dispatch(END);
  await store.sagaTask.toPromise();

  const redirect = await handleRedirectServerSide(store, ctx);
  const props = await handleGetPropsServerSide(store, cookieTheme);

  const { BurnRedeemSlice: burnRedeemData } = (await store.getState()) || {};
  const { burnRedeemDetail } = burnRedeemData || {};

  if (!burnRedeemDetail?._id || burnRedeemDetail === NOTFOUND) {
    return {
      redirect: {
        permanent: false,
        destination: WEB_URL.PAGE404,
      },
    };
  }

  return {
    props: {
      ...props,
      ...params,
      host,
      role,
      password: password || publishPassword || '',
      ...(await serverSideTranslations(locale, ['common'])),
    },
    ...redirect,
  };
});

export default BurnRedeemEventDetail;
