import { FC, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { deactivateConnect, useConnectWallet, useSwitchAccount } from '@common//customHook';
import { CURRENT_WALLET } from 'common/constant';
import { getConfigAddress } from 'redux/layout/slice';
import { getAccountStart } from 'redux/profile/slice';
import { getListCoinStart } from 'redux/coin/slice';
import { selectCurrentWallet, selectAuthenToken, selectAuthenAddress } from 'redux/home/selector';
import { useWeb3React } from '@web3-react/core';
import { loginStart, logout } from 'redux/home/slice';
import { getCurrentLanguageStart } from 'redux/layout/slice';
import { selectLanguage, selectIsNFTDetailPage } from 'redux/layout/selector';
import { selectType } from 'redux/home/selector';
import { reset } from 'redux/home/slice';
import { useRouter } from 'next/router';
import { NO_REDIRECT_LANGUAGE_URLS } from 'common/constant/url';
import { PATH_WITH_LOADMORE } from 'common/constant';
import { getPreviousPathName } from 'redux/layout/slice';
import { selectChainId } from 'redux/preference/selector';
import { getAndEnableNamiService, getIsCardanoChain } from 'utils/cardano';
import useCardanoChain from '@common//customHook/useCardanoChain';

const Wrapper: FC<{
  children: any;
}> = ({ children }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { asPath, locale } = router;
  const { connectInjected, connectWalletConnect, connectCoinbaseWallet, connectDeactivate } = useConnectWallet();
  const { chainId: web3ChainId, account, connector, isActive /* active, deactivate */ } = useWeb3React();
  const { account: accountCardano, chainId: chainIdCardano } = useCardanoChain(true);
  const currentWallet = useAppSelector(selectCurrentWallet);
  const token = useAppSelector(selectAuthenToken);
  const address = useAppSelector(selectAuthenAddress);
  const language = useAppSelector(selectLanguage);
  const type = useAppSelector(selectType);
  const IsNFTDetail = useAppSelector(selectIsNFTDetailPage);
  const storeChainId = useAppSelector(selectChainId);
  const isCardanoChain = getIsCardanoChain(storeChainId);
  useSwitchAccount(getAccountStart());

  useEffect(() => {
    dispatch(getConfigAddress());
    dispatch(getListCoinStart());
  }, []);

  useEffect(() => {
    if (type === 'logout') {
      if (isActive) {
        deactivateConnect(connector);
      }
      dispatch(reset());
    }
  }, [type]);

  // TODO:
  useEffect(() => {
    if (token && currentWallet && !isActive) {
      if (currentWallet === CURRENT_WALLET.METAMASK) {
        setTimeout(() => connectInjected(), 700);
      }
      //Todo: Sprint 8
      if (currentWallet === CURRENT_WALLET.WALLET_CONNECT && localStorage.getItem('walletconnect')) {
        setTimeout(() => connectWalletConnect(), 700);
      }

      // if (currentWallet === CURRENT_WALLET.COIN_BASE_CONNECT && localStorage.getItem(COINBASE_KEY.SESSION_SECRET)) {
      if (currentWallet === CURRENT_WALLET.COIN_BASE_CONNECT) {
        setTimeout(() => connectCoinbaseWallet(storeChainId?.toString()), 700);
      }
      if (currentWallet === CURRENT_WALLET.NAMI_CONNECT) {
        setTimeout(() => {
          const connectNami = async () => {
            try {
              const { namiAddress, chainIdNami } = await getAndEnableNamiService();

              if (namiAddress && address !== namiAddress?.toLowerCase()) {
                dispatch(loginStart({ address: namiAddress, chainId: chainIdNami }));
              }
            } catch (e) {
              console.log('e', e);
            }
          };
          connectNami();
        }, 700);
      }
    }
  }, [token, currentWallet]);

  useEffect(() => {
    if (token && !currentWallet) {
      deactivateConnect(connector);
      dispatch(logout());
      deactivateConnect(connector);
    }
  }, [token, currentWallet]);

  useEffect(() => {
    if (isCardanoChain) {
      return;
    }
    if (type !== 'logout' && address !== account?.toLowerCase() && !!isActive && !!account && !!web3ChainId) {
      console.log('web3ChainId, account, connector, isActive', web3ChainId, account, connector, isActive);
      dispatch(loginStart({ address: account, chainId: web3ChainId }));
    }
  }, [isActive, account, web3ChainId, address]);

  useEffect(() => {
    if (!isCardanoChain || !accountCardano || !chainIdCardano) {
      return;
    }
    if (address !== accountCardano?.toLowerCase() && token) {
      dispatch(loginStart({ address: accountCardano, chainId: chainIdCardano }));
    }
  }, [accountCardano, chainIdCardano]);

  // TODO: use in wallet connect v1
  // useEffect((): any => {
  //   walletConnect.on('Web3ReactDeactivate', () => {
  //     dispatch(logout());
  //   });

  //   return () => walletConnect.removeListener('Web3ReactDeactivate', () => console.log('Web3ReactDeactivate'));
  // }, []);

  // useEffect((): any => {
  //   walletConnect.on('Web3ReactDeactivate', () => {
  //     dispatch(logout());
  //   });

  //   return () => walletConnect.removeListener('Web3ReactDeactivate', () => console.log('Web3ReactDeactivate'));
  // }, []);

  useEffect(() => {
    const hostname = window.location.hostname;
    const port = window.location.port;
    dispatch(getCurrentLanguageStart({ host: `${hostname}${!!port ? ':' + port : ''}` }));
    // dispatch(getCurrentLanguageStart({ host: 'fiat-poly1.staging.ekoios.net' }));
  }, []);

  useEffect(() => {
    if (language && locale !== language && !NO_REDIRECT_LANGUAGE_URLS.includes(router.pathname)) {
      router.replace(asPath, asPath, { locale: language });
    }
  }, [language, router]);

  useEffect(() => {
    router.beforePopState((route): any => {
      const { url } = route;
      const isPath = PATH_WITH_LOADMORE.some((item) => url.includes(item));
      if (isPath && IsNFTDetail) {
        dispatch(getPreviousPathName('/nft'));
      } else {
        dispatch(getPreviousPathName(''));
      }
      return true;
    });
  }, [IsNFTDetail]);

  return children;
};

export default Wrapper;
