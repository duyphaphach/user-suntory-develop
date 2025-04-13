import { FC, useEffect } from 'react';
import { Row, Col, Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import cx from 'classnames';

import { buttonResell } from '@common//constant/buttonConfig';
import Button from '@components//Base/Button';
import ModalConfirm from 'components/Base/Modal/ModalConfirm';
import { useModal } from '@common//customHook';
import { CURRENT_WALLET, END_LOCK_TIME_FORMAT, RESELL_ORDER_STATUS } from '@common//constant';
import { useAppSelector } from '@common//customHook/store';
import { selectAuthenToken } from 'redux/home/selector';
import moment from 'moment';

const { Paragraph } = Typography;

const ResellButton: FC<any> = ({
  isUnlockResell,
  showResellBtn,
  showTransferBtn,
  showCancelResellBtn,
  onOpenModalResell,
  onOpenModalTranfer,
  onCancelResell,
  resellDataNft,
  setIsProcessingModalOpen,
  isDeactivateResellProcessing,
  whitelistId,
  isUserAbleToBuy,
  hideBuyButton,
  endLockDate,
}) => {
  const { t } = useTranslation('common');
  const enableTransfer = endLockDate ? moment().isAfter(moment(endLockDate)) : true;

  const {
    visible: visibleModalConfirmCancelResell,
    onOpenModal: onOpenModalConfirmCancelResell,
    onCloseModal: onCloseModalConfirmCancelResell,
  } = useModal(false);

  const isInvalidCurrentResellOrder = resellDataNft?.nftOrderResell?.status === RESELL_ORDER_STATUS.INVALID;
  const onConfirmCancelResell = () => {
    onCloseModalConfirmCancelResell();
    onCancelResell();
  };
  const authToken = useAppSelector(selectAuthenToken);
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const isWeb2TransferNFT = CURRENT_WALLET.WEB2 === currentWallet;

  useEffect(() => {
    if (authToken && visibleModalConfirmCancelResell) {
      onCloseModalConfirmCancelResell();
    }
  }, [authToken]);

  return (
    <>
      {isUnlockResell && (showResellBtn || showCancelResellBtn) && (
        <div
          className={cx('nft--resell__btn', {
            'nft--resell__btn--invalid': isInvalidCurrentResellOrder,
          })}
        >
          <div className="container">
            <Row align="middle" justify="end" gutter={[16, 16]}>
              {isInvalidCurrentResellOrder && (
                <Col xs={24} md={24} lg={18}>
                  <div>{t('resell.resellInvalidWarning')}</div>
                </Col>
              )}
              {!enableTransfer && (
                <Col xs={24} md={24} lg={18}>
                  <div
                    className="description-transfer"
                    dangerouslySetInnerHTML={{
                      __html: t('nft_detail.description_transfer_nft', {
                        time: moment(endLockDate).format(END_LOCK_TIME_FORMAT),
                      }),
                    }}
                  />
                </Col>
              )}
              <Col xs={24} md={24} lg={6}>
                <Row align="middle" justify="end" gutter={[8, 8]}>
                  {showTransferBtn && (
                    <Col className="nft--resell__transfer-btn-group">
                      <Button
                        handleOnClick={onOpenModalTranfer}
                        disabled={!enableTransfer || (isWeb2TransferNFT && !resellDataNft?.transferAvailble)}
                        data={{
                          lineHeight: 16,
                          background: 'var(--color_button_main_bg)',
                          ...buttonResell,
                        }}
                      >
                        {t('common.transfer')}
                      </Button>
                    </Col>
                  )}
                  {/* <Col className="nft--resell__sell-btn-group">
                    {showResellBtn ? (
                      <Button
                        handleOnClick={onOpenModalResell}
                        data={{
                          lineHeight: 16,
                          background: 'var(--color_button_main_bg)',
                          ...buttonResell,
                        }}
                      >
                        {t('common.sell')}
                      </Button>
                    ) : (
                      <>
                        <Button
                          handleOnClick={async () => {
                            if (isDeactivateResellProcessing) {
                              return setIsProcessingModalOpen(true);
                            }
                            if (isCardanoChain) {
                              const haveCollateral = await checkCollateral(DEFAULT_FEE_CANCEL_CARDANO);
                              if (!haveCollateral) {
                                return;
                              }
                            }
                            onOpenModalConfirmCancelResell();
                          }}
                          data={{
                            lineHeight: 16,
                            ...buttonResell,
                            background: 'var(--color_button_main_bg)',
                            color: 'var(--color_button_main_text)',
                          }}
                        >
                          {t('resell.cancelSellingTitle')}
                        </Button>
                      </>
                    )}
                  </Col> */}
                </Row>
              </Col>
            </Row>
          </div>
        </div>
      )}

      {whitelistId && isUserAbleToBuy && !hideBuyButton && authToken && (
        <div className="pos-rel">
          <Row align="middle" justify="center" className="nft--resell__btn button__reserved--bg">
            <div className="container">
              <Paragraph>{t('whitelist.reserve')}</Paragraph>
            </div>
          </Row>
          <Row align="middle" justify="center" className="nft--resell__btn button__reserved">
            <div className="container">
              <Paragraph>{t('whitelist.reserve')}</Paragraph>
            </div>
          </Row>
        </div>
      )}

      <ModalConfirm
        visible={visibleModalConfirmCancelResell}
        onClose={onCloseModalConfirmCancelResell}
        title={t('resell.cancelSellingTitle')}
        content={t('resell.cancelSellingContent')}
        onConfirm={onConfirmCancelResell}
      />
    </>
  );
};

export default ResellButton;
