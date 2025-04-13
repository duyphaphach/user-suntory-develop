import { selectIsDisabledSwitchMode } from './../../components/Header/selector';
import {
  BSCMainnetChainIdDec,
  BSCTestnetChainIdDec,
  CURRENT_WALLET,
  DARK_MODE,
  EtherMainnetChainIdDec,
  EtherTestnetChainIdDec,
  MeldMainnetChainIdDec,
  MeldTestnetChainIdDec,
  PolygonMainnetChainIdDec,
  PolygonTestnetChainIdDec,
} from './../constant/index';
import { selectThemeType } from 'redux/config/selector';
import {
  selectChainId,
  selectDefaultTheme,
  selectIsUnlockDarkmode,
  selectStoreInfo,
} from './../../redux/preference/selector';
import { useRouter } from 'next/router';
import { useRef, useMemo, useEffect, MutableRefObject, useState, Dispatch, SetStateAction } from 'react';
import { chain, isArray } from 'lodash';
import { parseCookies, setCookie } from 'nookies';
import Socket from 'utils/socket';
import { useWeb3React } from '@web3-react/core';
import {
  selectIsShowStorePublishButton,
  selectUserInputPassword,
  selectPublishStatus,
  selectIsStoreClose,
} from 'redux/preference/selector';
import { LIGHT_MODE, PUBLISH_PASSWORD, PUBLISH_STATUS, SOCKET_EVENT, THEME } from '../constant';
import { selectPreviewMode } from 'redux/preview/selector';
import { selectMaintainMode } from 'redux/maintain/selector';
import { useAppDispatch, useAppSelector } from './store';
import { getMaintainModeStart, setRemaintime, setMainTainCountdownStart } from 'redux/maintain/slice';
import { NO_THEME_URLS, WEB_URL, handleDynamicUrl } from '../constant/url';
import { logout } from 'redux/home/slice';
import {
  getErrorConnectMessage,
  metaMask,
  hooksMetaMask,
  getAddChainParameters,
  coinBSC,
  hooksCoinBSC,
  coinPoly,
  hooksCoinPoly,
  coinETH,
  hooksCoinETH,
  walletConnectPoly,
  hooksWalletConnectPoly,
  walletConnectETH,
  hooksWalletConnectETH,
  walletConnectBSC,
  hooksWalletConnectBSC,
  walletConnectMeld,
  hooksWalletConnectMeld,
} from 'connectors';
import { WalletConnect as WalletConnectV2 } from '@web3-react/walletconnect-v2';
import { initMode } from '@components//Header/slice';
import { getProvider, isNativeToken } from 'utils/helpers';
import WalletService from 'services/accounts/WalletService';
import { AUCTION_EVENT_STATUS } from '../constant/auction';
import { THEME_TYPE } from '../constant/themeSetting';
import { AIRDROP_EVENT_STATUS } from '../constant/airdrop';
import { Connector } from '@web3-react/types';
import { selectCurrentWallet } from 'redux/home/selector';
import { SUBCRIPTION_PLAN } from '../constant/subcriptionPlan';

export function useTimeout(callback: Function, timeout = 0): any {
  const timeoutId: MutableRefObject<null | number> = useRef(null);
  const handler = useMemo(() => {
    return {
      start(overrideTimeout: number | undefined = undefined): void {
        handler.stop();
        timeoutId.current = setTimeout(callback, overrideTimeout === undefined ? timeout : overrideTimeout);
      },

      stop(): void {
        if (timeoutId.current) {
          clearTimeout(timeoutId.current);
        }
      },

      restart(): void {
        handler.stop();
        handler.start();
      },
    };
  }, [callback, timeout]);

  useEffect(() => {
    return () => {
      handler.stop();
    };
  }, []);

  return handler;
}

export function useInterval(callback: Function, interval: number | undefined) {
  const intervalId: MutableRefObject<null | number> = useRef(null);
  const handler = useMemo(() => {
    return {
      start(overrideInterval: number | undefined = undefined): void {
        handler.stop();
        intervalId.current = setInterval(callback, overrideInterval === undefined ? interval : overrideInterval);
      },

      stop(): void {
        if (intervalId.current) {
          clearInterval(intervalId.current);
        }
      },

      restart() {
        handler.stop();
        handler.start();
      },
    };
  }, [callback, interval]);

  useEffect(() => {
    return () => {
      handler.stop();
    };
  }, []);

  return handler;
}

export const useModal = (
  defaultState = false,
): {
  visible: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  setVisible: Dispatch<SetStateAction<boolean>>;
  onToggleModal: () => void;
} => {
  const [visible, setVisible] = useState(defaultState);
  const onOpenModal = () => {
    setVisible(true);
  };
  const onCloseModal = () => {
    setVisible(false);
  };
  const onToggleModal = () => {
    setVisible((prevState) => !prevState);
  };

  return {
    visible,
    onOpenModal,
    onCloseModal,
    setVisible,
    onToggleModal,
  };
};

export const useSwitchAccount = (callback: any) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.AuthenSlice?.token);
  useEffect(() => {
    if (token) {
      dispatch(callback);
    }
  }, [token]);
};

export const useAccountsChanged = (callback: any) => {
  useEffect(() => {
    window.ethereum.on('accountsChanged', function (accounts: any) {
      callback();
    });
  }, [window]);
};

export const useAuth = () => {
  const token = useAppSelector((state) => state?.AuthenSlice?.token);
  const router = useRouter();
  const { locale } = router;
  useEffect(() => {
    if (!token) {
      router.push(WEB_URL.HOME, WEB_URL.HOME, { locale });
    }
  }, [token]);
};

export const useSocket = ({
  event,
  handleEvent,
  dependences,
  nonAuthen,
}: {
  event: string | string[];
  handleEvent: any;
  dependences?: any;
  nonAuthen?: boolean;
}) => {
  const token = useAppSelector((state) => state?.AuthenSlice?.token);
  // useEffect(() => {
  //   const socketIo = new Socket();
  //   const socketInstance = socketIo.getInstance();
  //   console.log('handleEvent: ', handleEvent);
  //   console.log('socketInstance: ', socketInstance);
  //   if (token || nonAuthen) {
  //     if (typeof event === 'string') {
  //       socketInstance.on(event, handleEvent);
  //     } else if (isArray(event)) {
  //       event.forEach((e: string) => {
  //         socketInstance.on(e, handleEvent);
  //       });
  //     }
  //   }
  //   return () => {
  //     if (token || nonAuthen) {
  //       if (typeof event === 'string') {
  //         socketInstance.off(event, handleEvent);
  //       } else if (isArray(event)) {
  //         event.forEach((e: string) => {
  //           socketInstance.off(e, handleEvent);
  //         });
  //       }
  //     }
  //   };
  // }, [token, ...(dependences || [])]);
};

export function usePrevious<T>(value: T): T {
  const ref: any = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

export const usePasswordMode = () => {
  const userInputPassword = useAppSelector(selectUserInputPassword);
  const publishStatus = useAppSelector(selectPublishStatus);
  const previewMode = useAppSelector(selectPreviewMode);
  const isShowStorePublishButton = useAppSelector(selectIsShowStorePublishButton);
  const router = useRouter();
  const storeName = router?.asPath?.split('/');

  const store = useAppSelector(selectStoreInfo);
  // console.log('🚀 ~ usePasswordMode ~ store:', store);
  const { status } = publishStatus;

  useEffect(() => {
    if (status === PUBLISH_STATUS.UNPUBLISH && !previewMode) {
      const { role, password: queryPassword } = router.query;
      //If user click to View Store from Store page
      if (!!isShowStorePublishButton && userInputPassword && role && queryPassword) {
        // handleDynamicUrl(store?.domain, '')
        router.replace(`${router.pathname}/${storeName?.[1]}`, undefined, { shallow: true });
        setCookie(null, PUBLISH_PASSWORD, userInputPassword, { path: '/' });
        return;
      }
    }
  }, [status, router, userInputPassword, isShowStorePublishButton, previewMode]);
};

export const useMaintainMode = () => {
  const dispatch = useAppDispatch();

  const { remainTime } = useAppSelector(selectMaintainMode);

  useEffect(() => {
    dispatch(getMaintainModeStart());
  }, []);

  useSocket({
    event: [SOCKET_EVENT.MAINTAIN_MODE_CHANGE],
    handleEvent: (data: any) => {
      if (!!data.maintainMode) {
        dispatch(setRemaintime(60));
        dispatch(setMainTainCountdownStart(true));
      } else {
        dispatch(setRemaintime(null));
        dispatch(setMainTainCountdownStart(false));
      }
    },
    dependences: [],
    nonAuthen: true,
  });

  useEffect(() => {
    if (remainTime !== null && remainTime <= 0) {
      dispatch(setRemaintime(null));
      dispatch(setMainTainCountdownStart(false));
      dispatch(getMaintainModeStart());
    }
  }, [remainTime]);
};

export const useRedirectClient = () => {
  const router = useRouter();
  const { locale } = router;

  const dispatch = useAppDispatch();

  const isCloseStore = useAppSelector(selectIsStoreClose);
  const { isMaintaining } = useAppSelector(selectMaintainMode);

  const userInputPassword = useAppSelector(selectUserInputPassword);
  const publishStatus = useAppSelector(selectPublishStatus);
  const previewMode = useAppSelector(selectPreviewMode);
  const { status } = publishStatus;
  const { connector } = useWeb3React();

  const store = useAppSelector(selectStoreInfo);

  const isProPlan = store?.subscriptionData?.packageType === SUBCRIPTION_PLAN.STANDARD; // pro plan === 30

  useEffect(() => {
    if (isMaintaining) {
      if (router.pathname !== WEB_URL.MAINTAIN) {
        router.replace(WEB_URL.MAINTAIN, WEB_URL.MAINTAIN, { locale });

        deactivateConnect(connector);
        dispatch(logout());
      }
      return;
    }

    if (router.pathname === WEB_URL.PAGE404 || router.pathname === WEB_URL.CLOSE) {
      return;
    }

    if (isCloseStore) {
      if (router.pathname !== WEB_URL.CLOSE) {
        console.log('store?.domain', store?.domain);
        router.replace(handleDynamicUrl(store?.domain, WEB_URL.CLOSE), handleDynamicUrl(store?.domain, WEB_URL.CLOSE), {
          locale,
        });
      }
      return;
    }

    const isStoreUnpublish = status === PUBLISH_STATUS.UNPUBLISH;
    if (isStoreUnpublish && !previewMode) {
      //If user open website when it still in unpublish mode
      if (!userInputPassword && router.pathname !== WEB_URL.PASSWORD) {
        router.replace(
          handleDynamicUrl(store?.domain, WEB_URL.PASSWORD),
          handleDynamicUrl(store?.domain, WEB_URL.PASSWORD),
          { locale },
        );
      }
      return;
    }

    // check mystery box, and burn redeem menu with pro plan
    if (!isProPlan && (router.pathname.includes(WEB_URL.BURN_REDEEM) || router.pathname.includes(WEB_URL.BOX_EVENT))) {
      router.replace(WEB_URL.HOME, WEB_URL.HOME, { locale });
      return;
    }
  }, [router, isCloseStore, isMaintaining, status, previewMode, userInputPassword, isProPlan]);
};

export const useDarkmode = () => {
  const dispatch = useAppDispatch();
  const isUnlockDarkmode = useAppSelector(selectIsUnlockDarkmode);
  const defaultTheme = useAppSelector(selectDefaultTheme);
  const previewMode = useAppSelector(selectPreviewMode);
  const themeType = useAppSelector(selectThemeType);
  const isDisabledSwitchMode = useAppSelector(selectIsDisabledSwitchMode);

  const router = useRouter();

  useEffect(() => {
    const setDefaultTheme = (): void => {
      if (isUnlockDarkmode) {
        if (isDisabledSwitchMode) {
          dispatch(initMode(defaultTheme || ''));
          return;
        }
        dispatch(initMode(parseCookies()[THEME] || defaultTheme || ''));
      } else {
        const pageNotHaveConfig = NO_THEME_URLS.includes(router.pathname);

        if (!previewMode && !pageNotHaveConfig) {
          setCookie(null, THEME, '', { path: '/' });
        }

        const isDarkTheme = [THEME_TYPE.GAME_THEME].includes(themeType);

        if (isDarkTheme) {
          dispatch(initMode(DARK_MODE));
        } else {
          dispatch(initMode(LIGHT_MODE));
        }
      }
    };
    setDefaultTheme();
  }, [isUnlockDarkmode, defaultTheme, previewMode, router.pathname, themeType, isDisabledSwitchMode]);
};

export const deactivateConnect = (connector: Connector) => {
  if (connector?.deactivate) {
    void connector.deactivate();
  } else {
    void connector.resetState();
  }
};

const onConnectWallet = async (connector: Connector, chainId: string | number) => {
  try {
    if (connector instanceof WalletConnectV2) {
      await connector.activate(Number(chainId));
    } else {
      await connector.activate(getAddChainParameters(Number(chainId)));
    }
  } catch (error) {
    console.log('error :>>', error);
  }
};

export const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const getChain = (chainId: string | number, currentWallet: string) => {
  if (
    (chainId === PolygonMainnetChainIdDec || chainId === PolygonTestnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.COIN_BASE_CONNECT
  ) {
    return { connector: coinPoly, hooks: hooksCoinPoly };
  }
  if (
    (chainId === EtherTestnetChainIdDec || chainId === EtherMainnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.COIN_BASE_CONNECT
  ) {
    return { connector: coinETH, hooks: hooksCoinETH };
  }
  if (
    (chainId === BSCTestnetChainIdDec || chainId === BSCMainnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.COIN_BASE_CONNECT
  ) {
    return { connector: coinBSC, hooks: hooksCoinBSC };
  }
  if (
    (chainId === PolygonMainnetChainIdDec || chainId === PolygonTestnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.WALLET_CONNECT
  ) {
    return { connector: walletConnectPoly, hooks: hooksWalletConnectPoly };
  }
  if (
    (chainId === EtherTestnetChainIdDec || chainId === EtherMainnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.WALLET_CONNECT
  ) {
    return { connector: walletConnectETH, hooks: hooksWalletConnectETH };
  }
  if (
    (chainId === BSCTestnetChainIdDec || chainId === BSCMainnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.WALLET_CONNECT
  ) {
    return { connector: walletConnectBSC, hooks: hooksWalletConnectBSC };
  }

  if (
    (chainId === MeldTestnetChainIdDec || chainId === MeldMainnetChainIdDec) &&
    currentWallet === CURRENT_WALLET.WALLET_CONNECT
  ) {
    return { connector: walletConnectMeld, hooks: hooksWalletConnectMeld };
  }
};

export const getConnectorWithHooks = (chainId: string | number, currentWallet: string) => {
  const objWallet = {
    [CURRENT_WALLET.METAMASK]: {
      connector: metaMask,
      hooks: hooksMetaMask,
    },
    [currentWallet]: getChain(chainId, currentWallet),
  };

  return objWallet[currentWallet] || {};
};

export const useConnectWallet = () => {
  const chainId = useAppSelector(selectChainId);
  const currentWallet = useAppSelector(selectCurrentWallet);
  const connectorWithHooks = getConnectorWithHooks(chainId, currentWallet) || {};
  const w2c = getConnectorWithHooks(chainId, CURRENT_WALLET.WALLET_CONNECT);

  const { connector: walletConnector, hooks }: any = connectorWithHooks;
  const { connector: walletConnectV2, _hooksV2 }: any = w2c;

  const connect = useMemo(() => {
    return {
      connectInjected(metamaskNotFound?: any, callbackSuccess?: any, callbackError?: any): void {
        // injected.isAuthorized().then(async (isAuthorized: boolean) => {
        metaMask?.connectEagerly().then(async () => {
          callbackSuccess && callbackSuccess();
          onConnectWallet(metaMask, chainId).catch((error) => {
            console.log('error Meta mask:>>', error);
            callbackError && callbackError();
            getErrorConnectMessage(error, metaMask.deactivate, metamaskNotFound);
          });
        });
      },

      connectWalletConnect(): void {
        walletConnectV2 &&
          onConnectWallet(walletConnectV2, chainId).catch(async (error) => {
            console.log('error activate', error);

            getErrorConnectMessage(error, walletConnectV2.deactivate);
          });
      },

      connectCoinbaseWallet(chainId: string): void {
        onConnectWallet(coinBSC, chainId)
          .then(() => {
            const acc = hooks?.useAccount() || '';
            console.log('acc', acc);
          })
          .catch((error) => {
            console.log('error :>>', error);
          });
      },

      connectDeactivate(): void {
        if (walletConnector) {
          if (walletConnector?.deactivate) {
            void walletConnector.deactivate();
            if (walletConnector.provider) {
              walletConnector.provider = undefined;
            }
          } else {
            void walletConnector.resetState();
          }
        }
      },
    };
  }, []);
  // re-connect when refresh

  useEffect(() => {
    walletConnector &&
      walletConnector.connectEagerly().catch((error: any) => {
        console.debug('Failed to connect eagerly to walletconnect', error);
      });
  }, []);
  return connect;
};

export const useCheckApproveCurrency = (
  tokenAddress: string,
  nftifyExchangeAddress: string,
  isVisible: boolean,
  youWillPay?: any,
  coinDecimal?: any,
) => {
  const wallet = new WalletService().getInstance();

  const { account, chainId, connector } = useWeb3React();
  const library = getProvider(connector?.provider);

  const [statusApprove, setStatusApprove] = useState(true);
  const getStatusCheckCurrency = async () => {
    let status;

    if (isNativeToken(tokenAddress)) {
      status = true;
    } else {
      status = await wallet.getStatusCheckCurrencyAllowance(
        library,
        account,
        nftifyExchangeAddress,
        tokenAddress,
        youWillPay,
        coinDecimal,
      );
    }

    setStatusApprove(status);
  };

  useEffect(() => {
    if (account && tokenAddress && isVisible) {
      getStatusCheckCurrency();
    }
  }, [chainId, account, tokenAddress, nftifyExchangeAddress, isVisible, youWillPay]);

  return { statusApprove, setStatusApprove };
};

export default { useInterval, useTimeout, useModal, useSwitchAccount, useSocket, usePrevious, useConnectWallet };

export const useBidEvent = (sellOrder: any) => {
  const { eventStatus, startDate, endDate, expiredDate, _id, sellOrderId } = sellOrder || {};
  const [bidEventStatus, setBidEventStatus] = useState(eventStatus);
  useEffect(() => {
    if (eventStatus) {
      const currentTime = Date.now();
      const startTime = new Date(startDate).getTime();
      const endTime = new Date(endDate).getTime();
      const expiredTime = new Date(expiredDate).getTime();
      if (eventStatus === AUCTION_EVENT_STATUS.ENDED) {
        setBidEventStatus(eventStatus);
        return;
      }
      if (currentTime > expiredTime) {
        setBidEventStatus(AUCTION_EVENT_STATUS.ENDED);
        return;
      }
      if (expiredTime > currentTime && currentTime > endTime) {
        setBidEventStatus(AUCTION_EVENT_STATUS.SELECTING);
        return;
      }
      if (endTime > currentTime && currentTime > startTime) {
        setBidEventStatus(AUCTION_EVENT_STATUS.LIVE);
        return;
      } else {
        setBidEventStatus(AUCTION_EVENT_STATUS.COMING_SOON);
      }
    }
  }, [sellOrder]);
  // [_id, sellOrderId]);
  return { bidEventStatus, setBidEventStatus };
};

export const useAirdropEvent = (countDownData: any) => {
  const { eventStatus, startDate, endDate, isUnlimitDuration } = countDownData || {};
  const [airdropEventStatus, setAirdropEventStatus] = useState(eventStatus);

  useEffect(() => {
    if (eventStatus) {
      const currentTime = Date.now();
      const startTime = new Date(startDate).getTime();
      const endTime = new Date(endDate).getTime();
      if (eventStatus === AIRDROP_EVENT_STATUS.ENDED || eventStatus === AIRDROP_EVENT_STATUS.CANCELLED) {
        setAirdropEventStatus(AIRDROP_EVENT_STATUS.ENDED);
        return;
      }
      if (isUnlimitDuration) {
        if (currentTime > startTime) {
          setAirdropEventStatus(AIRDROP_EVENT_STATUS.LIVE);
          return;
        }
        if (currentTime > endTime) {
          setAirdropEventStatus(AIRDROP_EVENT_STATUS.ENDED);
          return;
        }
      } else {
        if (endTime > currentTime && currentTime > startTime) {
          setAirdropEventStatus(AIRDROP_EVENT_STATUS.LIVE);
          return;
        } else {
          setAirdropEventStatus(AIRDROP_EVENT_STATUS.COMING_SOON);
        }
      }
    }
  }, [startDate, endDate, eventStatus, isUnlimitDuration]);
  return { airdropEventStatus, setAirdropEventStatus };
};
