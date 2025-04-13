import { appWithTranslation } from 'next-i18next';
import { Web3ReactHooks, Web3ReactProvider } from '@web3-react/core';
import 'antd/dist/antd.css';
import 'swiper/swiper.scss';
import 'swiper/components/navigation/navigation.scss';
import { wrapper } from 'redux/configStore';
import { useStore } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { getToken } from 'services/api';
import Wrapper from 'components/Wrapper';
import { useMaintainMode } from '@common//customHook';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { useThemeColor } from '@common//customHook/theme';
import { useEffect, useMemo } from 'react';
import '../styles/_theme.scss';
import '../styles/_game-theme.scss';
import { ConfigProvider } from 'antd';
import { useAppSelector } from '@common//customHook/store';
import { selectLanguage } from 'redux/layout/selector';
import en_US from 'antd/lib/locale/en_US';
import ja_JP from 'antd/lib/locale/ja_JP';
import zh_CN from 'antd/lib/locale/zh_CN';
import es_ES from 'antd/lib/locale/es_ES';
import fr_FR from 'antd/lib/locale/fr_FR';
import { LANGUAGE } from '@common//constant';
import {
  metaMask,
  hooksMetaMask,
  coinBSC,
  hooksCoinBSC,
  coinETH,
  hooksCoinETH,
  coinPoly,
  hooksCoinPoly,
  walletConnectBSC,
  hooksWalletConnectBSC,
  walletConnectETH,
  hooksWalletConnectETH,
  walletConnectPoly,
  hooksWalletConnectPoly,
  hooksWalletConnectMeld,
  walletConnectMeld,
  coinMeld,
  hooksCoinMeld,
} from 'connectors';
import { MetaMask } from '@web3-react/metamask';
import { WalletConnect } from '@web3-react/walletconnect-v2';
import { CoinbaseWallet } from '@web3-react/coinbase-wallet';

const onBeforeLift = (authenSlice: any) => () => {
  getToken(authenSlice?.token);
};

const getLanguageAntd = (lang: string) => {
  switch (lang) {
    case LANGUAGE.JP:
      return ja_JP;
    case LANGUAGE.CN:
      return zh_CN;
    case LANGUAGE.ES:
      return es_ES;
    case LANGUAGE.FR:
      return fr_FR;
    case LANGUAGE.JP:
      return en_US;
  }
  return en_US;
};

const MyApp = ({ Component, pageProps }: any) => {
  const store = useStore();
  const { AuthenSlice: authenSlice, ConfigSlice: configSlice, PreferenceSlice: preferenceSlice } = store.getState();
  const themeType = configSlice?.themeType || preferenceSlice?.storeInfo.themeType;
  const language = useAppSelector(selectLanguage);

  useThemeColor();
  useMaintainMode();

  useEffect(() => {
    if (themeType === THEME_TYPE.DEFAULT) {
      document.body.classList.remove('theme-game');
    } else if (themeType === THEME_TYPE.GAME_THEME) {
      if (!document.body.classList.contains('theme-game')) {
        document.body.classList.add('theme-game');
      }
    }
  }, [themeType]);

  const isClient = typeof window !== 'undefined';

  const connectors: [MetaMask | WalletConnect | CoinbaseWallet, Web3ReactHooks][] = useMemo(
    () => [
      [metaMask, hooksMetaMask],
      [walletConnectBSC, hooksWalletConnectBSC],
      [walletConnectETH, hooksWalletConnectETH],
      [walletConnectPoly, hooksWalletConnectPoly],
      [walletConnectMeld, hooksWalletConnectMeld],
      [coinBSC, hooksCoinBSC],
      [coinETH, hooksCoinETH],
      [coinPoly, hooksCoinPoly],
      [coinMeld, hooksCoinMeld],
    ],
    [],
  );

  return isClient ? (
    <Web3ReactProvider
      connectors={connectors}
      key={preferenceSlice?.storeInfo?.networkType} /* getLibrary={getLibrary} */
    >
      <PersistGate persistor={(store as any).__persistor} loading={null} onBeforeLift={onBeforeLift(authenSlice)}>
        <Wrapper>
          <ConfigProvider autoInsertSpaceInButton={false} locale={getLanguageAntd(language)}>
            <Component {...pageProps} />
          </ConfigProvider>
        </Wrapper>
      </PersistGate>
    </Web3ReactProvider>
  ) : (
    <Web3ReactProvider
      connectors={connectors}
      key={preferenceSlice?.storeInfo?.networkType} /* getLibrary={getLibrary} */
    >
      <Wrapper>
        <Component {...pageProps} />
      </Wrapper>
    </Web3ReactProvider>
  );
};

export default wrapper.withRedux(appWithTranslation(MyApp));
