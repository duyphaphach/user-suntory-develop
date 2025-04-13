import React, { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { Typography } from 'antd';
import { useWeb3React } from '@web3-react/core';
import { useDispatch, useStore } from 'react-redux';

import { setCurrentWallet } from 'redux/home/slice';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import ButtonConnectWallet from 'components/ButtonConnectWallet';
import { selectPreviewMode } from 'redux/preview/selector';
import showMessage from '@components//Message';
// import { getErrorMessage } from 'utils/helpers';
import icon_metamask from 'public/svg/logo_metamask.svg';
import icon_walletconnect from 'public/svg/icon_walletconnect.svg';
import icon_right from 'public/svg/icon_right.svg';

import { BREAKPOINT_LG, CURRENT_WALLET, ChainIdSupportWeb2, VERIFY_CODE_TYPE } from 'common/constant';
import { handleDynamicUrl, WEB_URL } from 'common/constant/url';
import { useRouter } from 'next/router';
import { useConnectWallet } from 'common/customHook';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { postWeb2GetOtpApi } from 'services/Authentication';
import { selectChainId, selectStoreInfo } from 'redux/preference/selector';
import VerifyOTP from '../VerifyOTP';
import { checkCustomTheme, useWindowSize } from 'utils';
const { Title } = Typography;
type ConnectWalletProps = {
  showPopupMetamaskModal?: any;
  hidePopupMetamaskModal?: any;
  onHideModal?: any;
  onOpenModalVerifySuccess?: any;
};

const RESTRICT_ROUTER = [WEB_URL.PAGE404, WEB_URL.CLOSE];

const ConnectWallet: React.FC<ConnectWalletProps> = ({
  showPopupMetamaskModal,
  hidePopupMetamaskModal,
  onOpenModalVerifySuccess,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { asPath } = router;
  const isCustomTheme = checkCustomTheme(asPath);
  const store = useStore();
  const storeData = useAppSelector(selectStoreInfo);
  const { PreferenceSlice: preferenceSlice } = store.getState();
  const [localWallet, setLocalWallet] = useState('');
  const [email, setEmail] = useState('');
  const chainId: number = useAppSelector(selectChainId);
  const { connector, isActive, account } = useWeb3React();
  const [showPreviewWarningMessage, setShowPreviewWarningMessage] = useState(false);
  const { connectInjected, connectWalletConnect } = useConnectWallet();
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const previewMode = useAppSelector(selectPreviewMode);
  const [width] = useWindowSize();
  const isMobile = width < BREAKPOINT_LG;

  const showWarning = () => {
    showMessage('error', t('message.E43'));
    setShowPreviewWarningMessage(true);
    setTimeout(() => {
      setShowPreviewWarningMessage(false);
    }, 3000);
  };

  const onMetamask = () => {
    if (isMobile && !window.ethereum) {
      const deeplinkUrl = `https://metamask.app.link/dapp/${window.location.href}`;
      window.open(deeplinkUrl, '_blank');
    } else {
      if (previewMode) {
        if (!showPreviewWarningMessage) {
          showWarning();
          return;
        } else {
          return;
        }
      }

      if (!!RESTRICT_ROUTER.includes(router.pathname)) {
        return;
      }
      if (!window.ethereum) {
        setLocalWallet(CURRENT_WALLET.METAMASK);
        return showPopupMetamaskModal();
      }
      connectInjected(null, showPopupMetamaskModal, hidePopupMetamaskModal);
      setLocalWallet(CURRENT_WALLET.METAMASK);
    }
  };

  //Todo:  Sprint 8
  const onWalletConnect = () => {
    if (previewMode) {
      if (!showPreviewWarningMessage) {
        showWarning();
        return;
      } else {
        return;
      }
    }

    if (!!RESTRICT_ROUTER.includes(router.pathname)) {
      return;
    }

    connectWalletConnect();
    setLocalWallet(CURRENT_WALLET.WALLET_CONNECT);
  };

  useEffect(() => {
    if (isActive && account) {
      hidePopupMetamaskModal(false);
      dispatch(setCurrentWallet(localWallet));
      connector.activate(Number(preferenceSlice?.storeInfo?.networkType));
    }
    if (!isActive) {
      dispatch(setCurrentWallet(localWallet));
    }
  }, [isActive, account, localWallet]);

  const handleGetOtp = async (email: string, chainId: number | undefined, callback?: any) => {
    const data = await postWeb2GetOtpApi({ email, chainId, type: VERIFY_CODE_TYPE.LOGIN });
    if (data?.meta?.code === 0) {
      setEmail(email);
      callback && callback();
    }
  };

  const onSubmit = async (values: { email: string }) => {
    if (previewMode) {
      if (!showPreviewWarningMessage) {
        showWarning();
        return;
      } else {
        return;
      }
    } else {
      handleGetOtp(values?.email, chainId);
    }
  };

  const handleBack = () => {
    setEmail('');
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .required(t('message.required', { fieldName: t('my_account.text_email') }))
      .trim()
      .email(t('message.E1')),
  });

  return (
    <div>
      {email ? (
        <VerifyOTP
          initialEmail={email}
          callbackSuccess={onOpenModalVerifySuccess}
          onBack={handleBack}
          className="otp-login"
        />
      ) : (
        <div className="connect_wallet">
          <Title className="title">{t('header.modal_connect_store')}</Title>
          <p
            dangerouslySetInnerHTML={{
              __html: t('header.modal_connectWallet_desc', { networkName: storeNetworkInfo?.name }),
            }}
            className="desc"
          />
          <ButtonConnectWallet className="btn" onSubmit={onMetamask}>
            <img className="btn__icon-logo" src={icon_metamask} alt={'icon_metamask'} />
            {t('header.modal_connectWallet_btnConnect')}
            <img className="btn__icon-right" src={icon_right} alt={icon_right} />
          </ButtonConnectWallet>
          <ButtonConnectWallet className="btn" onSubmit={onWalletConnect}>
            <img className="btn__icon-logo" src={icon_walletconnect} alt={'icon_walletconnect'} />
            {t('header.modal_walletConnect_btnConnect')}
            <img className="btn__icon-right" src={icon_right} alt={icon_right} />
          </ButtonConnectWallet>
          <br></br>
          {ChainIdSupportWeb2.includes(chainId) && (
            <>
              <div className="connect-email">
                <span></span> &nbsp;&nbsp;Or &nbsp;&nbsp;<span></span>
              </div>
              <br></br>
              <div className="login-email">
                <Formik initialValues={{ email: '' }} onSubmit={onSubmit} validationSchema={validationSchema}>
                  {() => (
                    <Form className="my-account-modal__container">
                      <FormItem
                        name="email"
                        required
                        placeholder={t('header.login_email')}
                        maxLength={256}
                        typeInput={TYPE_INPUT.TEXT}
                        suffix={
                          <button type="submit">
                            <ArrowRightOutlined />
                          </button>
                        }
                        // onChange={onChangeUsername(setFieldValue)}
                        // onBlur={onBlur(setFieldValue)}
                      />
                    </Form>
                  )}
                </Formik>
              </div>
              {isCustomTheme ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: t('header.login_des_lagrange', {
                      service: handleDynamicUrl(storeData?.domain, `${WEB_URL.TERMS_OF_SERVICE}`),
                      policy: handleDynamicUrl(storeData?.domain, `${WEB_URL.PRIVACY_POLICY}`),
                    }),
                  }}
                  className="login-des"
                ></div>
              ) : (
                <div
                  dangerouslySetInnerHTML={{
                    __html: t('header.login_des'),
                  }}
                  className="login-des"
                ></div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ConnectWallet;
