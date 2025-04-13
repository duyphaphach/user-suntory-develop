import { FC, MutableRefObject, useEffect, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import { Image } from 'antd';
import { useWeb3React } from '@web3-react/core';

import Button from '@components//Base/Button';
import ThemeToggle from '../ThemeToggle';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectStoreNetworkInfo, selectThemeType } from 'redux/config/selector';
import Profile from '../Profile';
import { NO_NETWORK_CHECK_URLS } from '@common//constant/url';
import { selectChainId, selectStoreInfo } from 'redux/preference/selector';
import { loginStart } from 'redux/home/slice';
import { getAddressWallet } from 'redux/profile/slice';
import { useModal } from '@common//customHook';
import Modal from 'components/Base/Modal';
import NetworkNotice from '../NetworkNotice';
import { selectAuthenToken, selectChainIdCardano } from 'redux/home/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { getAndEnableNamiService, getIsCardanoChain } from 'utils/cardano';
import { ChainIdSupportWeb2 } from '@common//constant';
import { checkCustomTheme } from 'utils';
import { useRouter } from 'next/router';

const UserInfo: FC<any> = ({ buttonConfig, themeButtonConfig, isUnlockDarkmode, handleOnClick, onCloseModal }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { asPath } = router;
  const { chainId: web3ChainId, isActive } = useWeb3React();

  const { disabledSwitchMode } = themeButtonConfig || {};

  const { icon }: any = useAppSelector(selectStoreNetworkInfo) || {};
  const chainId: number = useAppSelector(selectChainId);
  const token = useAppSelector(selectAuthenToken);
  const store = useAppSelector(selectStoreInfo);
  const addressWallet = useAppSelector((state) => state.profileSlice?.addressWallet);
  const themeType = useAppSelector(selectThemeType);
  const { visible: visibleNetworkModal, setVisible: setVisibleNetworkModal } = useModal();
  const chainIdCardano = useAppSelector(selectChainIdCardano);
  const isCustomTheme = checkCustomTheme(asPath);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const isCardanoChain = getIsCardanoChain(chainId);
  const textLogin = t('common.login');
  const tokenRef: MutableRefObject<any | HTMLElement> = useRef(null);

  const networkError = (status: boolean) => {
    if (tokenRef.current) {
      setVisibleNetworkModal(status);
    }
  };
  // console.log('addressWallet', addressWallet);

  useEffect(() => {
    tokenRef.current = token;
  }, [token]);

  useEffect(() => {
    if (NO_NETWORK_CHECK_URLS.includes(location.pathname)) {
      networkError(false);
      return;
    }
    if (isCardanoChain && token) {
      const checkNamiChain = async () => {
        if (chainId && chainId !== chainIdCardano) {
          networkError(true);
          return;
        }
        networkError(false);
      };
      checkNamiChain();
      return;
    }
    if (token && isActive) {
      if (chainId && chainId !== web3ChainId) {
        networkError(true);
        return;
      }
      networkError(false);
    }
  }, [token, web3ChainId, chainId, isActive, location, chainIdCardano]);

  useEffect(() => {
    async function getMetaMask() {
      if (addressWallet && chainId && token) {
        dispatch(loginStart({ address: addressWallet, chainId }));
        dispatch(getAddressWallet(''));
      }
    }
    if (isCardanoChain) {
      return;
    }
    getMetaMask();
  }, [addressWallet, chainId]);

  useEffect(() => {
    async function loginWithNami() {
      const { chainIdNami } = await getAndEnableNamiService();
      if (addressWallet && chainIdNami && token) {
        dispatch(loginStart({ address: addressWallet, chainId: chainIdNami }));
        dispatch(getAddressWallet(''));
      }
    }
    if (isCardanoChain && token) {
      loginWithNami();
    }
  }, [addressWallet]);

  return (
    <>
      {icon && isGameTheme && <Image preview={false} width={40} src={icon} alt="Chain icon" />}
      {token ? (
        <Profile token={token} onCloseModal={onCloseModal} />
      ) : (
        <Button data={buttonConfig} handleOnClick={handleOnClick} className={isCustomTheme ? 'lagrange-login-btn' : ''}>
          {ChainIdSupportWeb2.includes(chainId) ? textLogin : t('common.connectWallet')}
        </Button>
      )}
      {isUnlockDarkmode && !isGameTheme && <ThemeToggle disabledSwitchMode={disabledSwitchMode} />}

      {!isCustomTheme && icon && !isGameTheme && <Image preview={false} width={40} src={icon} alt="Chain icon" />}

      <Modal
        showIconClose={false}
        visible={visibleNetworkModal}
        handleOnCancel={onCloseModal}
        wrapClassName="header__modal"
        width={545}
        destroyOnClose
      >
        <NetworkNotice />
      </Modal>
    </>
  );
};

export default UserInfo;
