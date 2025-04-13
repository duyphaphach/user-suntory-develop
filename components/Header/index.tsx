import { BREAKPOINT_LG, BREAKPOINT_SM, CURRENT_WALLET, KEY_RENDER_COMPONENT } from '@common//constant';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { deactivateConnect, useModal } from '@common//customHook';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { Skeleton, Space } from 'antd';
import cx from 'classnames';
import NfitifyLogoComponent from 'components/Base/Logo';
import NfitifyModalComponent from 'components/Base/Modal';
import StyleContainer from 'components/Base/Wrapper';
import { get, isEmpty, throttle } from 'lodash';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import MenuOutlined from 'public/svg/menu_outline';
import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import { Events } from 'react-scroll';
import defaultConfig from 'redux/config/defaultConfig';
import { selectConfigHeader, selectThemeType } from 'redux/config/selector';
import { selectIsUnlockDarkmode, selectStoreInfo } from 'redux/preference/selector';
import { skipUpdateAccountStart } from 'redux/profile/slice';
import { checkCustomTheme, checkMkpTheme, useWindowSize } from 'utils';
import SearchBar from '../Base/Searchbar';
import MaintainCountdown from '../MaintainCountdown';
import Announcement from './Announcement';
import ConnectWallet from './ConnectWallet';
import DrawerMenu from './Drawer';
import MenuTop from './MenuTop';
import PopupMetamask from './PopupMetamask';
import ThemeToggle from './ThemeToggle';
import MyAccountModal from './UpdateMyAccountModal';
import UserInfo from './UserInfo';
import IconSuccess from 'public/svg/icon_success.svg';
import { useWeb3React } from '@web3-react/core';
import { logout } from 'redux/home/slice';
type HeaderProps = Record<string, never>;

const Header: React.FC<HeaderProps> = () => {
  const { t } = useTranslation('common');
  const { account, connector } = useWeb3React();
  const dispatch = useAppDispatch();
  const location = useRouter();
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const store = useAppSelector(selectStoreInfo);
  const { locale, asPath } = location || {};
  const isCustomTheme = checkCustomTheme(asPath);
  const isMkpTheme = checkMkpTheme(asPath);
  const [width] = useWindowSize();
  const isMobile = width < BREAKPOINT_LG;
  const isMobileLagrange = width < BREAKPOINT_SM;
  const { visible: visibleModal, onOpenModal, onCloseModal } = useModal();

  // useEffect(() => {
  //   if ([CURRENT_WALLET.METAMASK, CURRENT_WALLET.WALLET_CONNECT].includes(currentWallet) && !account) {
  //     deactivateConnect(connector);
  //     dispatch(logout());
  //   }
  // }, [account]);

  const {
    visible: visibleVerifySuccess,
    onOpenModal: onOpenModalVerifySuccess,
    onCloseModal: onCloseModalVerifySuccess,
  } = useModal();

  const {
    visible: visiblePopupMetamask,
    onOpenModal: showPopupMetamaskModal,
    onCloseModal: hidePopupMetamaskModal,
  } = useModal();
  const {
    visible: visibleMyAccountModal,
    onOpenModal: onOpenMyAccountModal,
    onCloseModal: onCloseMyAccountModal,
    setVisible: setVisibleMyAccountModal,
  } = useModal();

  const [hash, setHash] = useState('home');
  const [isAllowSetHash, setIsAllowSetHash] = useState(true);
  const [isEthereum, setIsEthereum] = useState(false);
  const [shrunk, setShrunk] = useState(false);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const configHeader: any = useAppSelector(selectConfigHeader);
  const navigationBase = get(configHeader, 'components.list.components.mobile.components.navigation.data', []);
  const navigationLagrange = [
    {
      text: 'Home',
      link: '/',
      children: [],
      isHash: false,
      key: 'Home',
      visible: true,
      className:
        asPath?.includes('discover') || asPath?.includes('activity')
          ? 'navigation-lagrange'
          : 'navigation-lagrange-active',
    },
    {
      text: 'Discover',
      link: '/discover',
      children: [],
      isHash: false,
      key: 'Discover',
      visible: true,
      className: asPath?.includes('discover') ? 'navigation-lagrange-active' : 'navigation-lagrange',
    },

    {
      text: 'Purchase History',
      link: '/activity',
      children: [],
      isHash: false,
      key: 'Activity',
      visible: true,
      className: asPath?.includes('activity') ? 'navigation-lagrange-active' : 'navigation-lagrange',
    },
  ];
  const navigationMarketplace = [
    {
      text: t('header.home'),
      link: '/',
      children: [],
      isHash: false,
      key: 'Home',
      visible: true,
      className:
        asPath?.includes('discover') || asPath?.includes('activity')
          ? 'navigation-lagrange'
          : 'navigation-lagrange-active',
    },
    {
      text: t('header.bottle'),
      link: '/bottle',
      children: [],
      isHash: false,
      key: 'Bottle',
      visible: true,
      className: asPath?.includes('bottle') ? 'navigation-lagrange-active' : 'navigation-lagrange',
    },
    {
      text: t('header.discover'),
      link: '/discover',
      children: [],
      isHash: false,
      key: 'Discover',
      visible: true,
      className: asPath?.includes('discover') ? 'navigation-lagrange-active' : 'navigation-lagrange',
    },
    {
      text: t('header.purchase_history'),
      link: '/activity',
      children: [],
      isHash: false,
      key: 'Activity',
      visible: true,
      className: asPath?.includes('activity') ? 'navigation-lagrange-active' : 'navigation-lagrange',
    },
  ];
  const navigation = isCustomTheme ? navigationLagrange : isMkpTheme ? navigationMarketplace : navigationBase;
  const myAccount: any = useAppSelector((state) => state.profileSlice.account);
  const isUnlockDarkmode = useAppSelector(selectIsUnlockDarkmode);
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  useEffect(() => {
    const scrollFunc = throttle(() => {
      setShrunk((isShrunk: boolean) => {
        if (!isShrunk && (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20)) {
          return true;
        }

        if (isShrunk && document.body.scrollTop < 4 && document.documentElement.scrollTop < 4) {
          return false;
        }

        return isShrunk;
      });
    }, 300);
    scrollFunc();

    window.addEventListener('scroll', scrollFunc, { passive: true });

    Events.scrollEvent.register('begin', (): void => {
      setHash('');
      setIsAllowSetHash(false);
    });
    Events.scrollEvent.register('end', (): void => {
      setIsAllowSetHash(true);
    });

    if (!window?.ethereum) {
      setIsEthereum(true);
    }

    return () => {
      window.removeEventListener('scroll', scrollFunc);
      scrollFunc.cancel();

      Events.scrollEvent.remove('begin');
      Events.scrollEvent.remove('end');
    };
  }, []);

  const handleRedirectHomePage = useCallback((hash) => {
    if (!document.getElementById(hash)) {
      location.push(WEB_URL.HOME);
      setHash(hash);
    }

    setIsDrawerOpen(false);
    setHash(hash);
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen((prevIsDrawerOpen) => !prevIsDrawerOpen);
  };

  const handleOnClick = (): void => {
    onOpenModal();
    setIsDrawerOpen(false);
  };

  const toggleMyAccountModal = useCallback(() => {
    setVisibleMyAccountModal((prevState) => !prevState);
  }, [visibleMyAccountModal]);

  const onSkipUpdateAccount = () => {
    dispatch(skipUpdateAccountStart({ callbackSuccess: toggleMyAccountModal }));
  };

  useEffect(() => {
    if (!isEmpty(myAccount) && myAccount?.buyerFirstUpdate) {
      if (currentWallet && currentWallet !== CURRENT_WALLET.WEB2) {
        onOpenMyAccountModal();
      }
    } else {
      onCloseMyAccountModal();
    }
  }, [myAccount]);

  const recursivelyRenderChild = (item: any): any => {
    const itemList = item?.components ? Object.values(item.components) : [];
    const themeButtonConfig = get(configHeader, 'components.list.components.mobile.components.button');
    const { disabledSwitchMode } = themeButtonConfig || {};

    if (!itemList.length) return null;
    return itemList.map((item: any, index: any) => {
      const childItemList = item?.components ? Object.values(item.components) : [];
      if (childItemList.length) {
        switch (item.type) {
          case KEY_RENDER_COMPONENT.LIST:
            return (
              <div className={item.className} key={index}>
                {recursivelyRenderChild(item)}
              </div>
            );
          case KEY_RENDER_COMPONENT.MOBILE:
            return (
              <div className={item.className} key={index}>
                {recursivelyRenderChild(item)}
              </div>
            );
        }
        return recursivelyRenderChild(item);
      } else {
        switch (item.type) {
          case KEY_RENDER_COMPONENT.LOGO:
            return (
              <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.HOME}`)} locale={locale} key={index}>
                <a>
                  <NfitifyLogoComponent key={index} data={item} />
                </a>
              </Link>
            );
          case KEY_RENDER_COMPONENT.SEARCH_BAR:
            return <SearchBar key={index} placeholder={t('common.search')} />;
          case KEY_RENDER_COMPONENT.BUTTON:
            const buttonConfig = get(defaultConfig, 'header.components.list.components.mobile.components.button');
            return (
              <UserInfo
                key={index}
                buttonConfig={buttonConfig}
                themeButtonConfig={themeButtonConfig}
                isUnlockDarkmode={isUnlockDarkmode}
                handleOnClick={handleOnClick}
                onCloseModal={onCloseModal}
              />
            );
          case KEY_RENDER_COMPONENT.NAVIGATION:
            if (isCustomTheme) {
              return (
                <Fragment key={index}>
                  {!isMobileLagrange && (
                    <MenuTop
                      handleRedirectHomePage={handleRedirectHomePage}
                      navigation={navigation}
                      mode="horizontal"
                      activeElement={hash}
                      isAllowSetHash={isAllowSetHash}
                    />
                  )}
                  {isMobileLagrange && (
                    <div className="header-mobile">
                      {isUnlockDarkmode && !isGameTheme && <ThemeToggle disabledSwitchMode={disabledSwitchMode} />}
                      <MenuOutlined onClick={toggleDrawer} />
                      {isDrawerOpen && (
                        <DrawerMenu
                          handleRedirectHomePage={handleRedirectHomePage}
                          visible={isDrawerOpen}
                          toggleDrawer={toggleDrawer}
                          navigation={navigation}
                          onClose={toggleDrawer}
                          data={item}
                          onClick={handleOnClick}
                        />
                      )}
                    </div>
                  )}
                </Fragment>
              );
            } else if (isMkpTheme) {
              return (
                <Fragment key={index}>
                  {!isMobileLagrange && (
                    <MenuTop
                      handleRedirectHomePage={handleRedirectHomePage}
                      navigation={navigation}
                      mode="horizontal"
                      activeElement={hash}
                      isAllowSetHash={isAllowSetHash}
                    />
                  )}
                  {isMobileLagrange && (
                    <div className="header-mobile">
                      <MenuOutlined onClick={toggleDrawer} />
                      {isDrawerOpen && (
                        <DrawerMenu
                          handleRedirectHomePage={handleRedirectHomePage}
                          visible={isDrawerOpen}
                          toggleDrawer={toggleDrawer}
                          navigation={navigation}
                          onClose={toggleDrawer}
                          data={item}
                          onClick={handleOnClick}
                        />
                      )}
                    </div>
                  )}
                </Fragment>
              );
            } else {
              return (
                <Fragment key={index}>
                  {!isMobile && (
                    <MenuTop
                      handleRedirectHomePage={handleRedirectHomePage}
                      navigation={navigation}
                      mode="horizontal"
                      activeElement={hash}
                      isAllowSetHash={isAllowSetHash}
                    />
                  )}

                  {isMobile && (
                    <div className="header-mobile">
                      {isUnlockDarkmode && !isGameTheme && <ThemeToggle disabledSwitchMode={disabledSwitchMode} />}
                      <MenuOutlined onClick={toggleDrawer} />
                      {isDrawerOpen && (
                        <DrawerMenu
                          handleRedirectHomePage={handleRedirectHomePage}
                          visible={isDrawerOpen}
                          toggleDrawer={toggleDrawer}
                          navigation={navigation}
                          onClose={toggleDrawer}
                          data={item}
                          onClick={handleOnClick}
                        />
                      )}
                    </div>
                  )}
                </Fragment>
              );
            }
        }
      }
    });
  };

  const recursivelyRender = useMemo(() => {
    if (configHeader) {
      const { direction, components, gap } = configHeader;
      return (
        <StyleContainer className="container" direction={direction} items={components} gap={gap} {...configHeader}>
          {recursivelyRenderChild(configHeader)}
        </StyleContainer>
      );
    }
    return (
      <div className="container container--skeleton">
        <Skeleton.Avatar active size="large"></Skeleton.Avatar>
        <div className="container-right">
          <Space>
            <Skeleton.Input active style={{ width: '200px' }}></Skeleton.Input>
            <Skeleton.Button active shape="round" />
          </Space>
        </div>
      </div>
    );
  }, [configHeader, recursivelyRenderChild]);

  return (
    <>
      <header
        id="header"
        className={cx(isCustomTheme ? 'header-lagrange' : 'header', {
          'tiny-header': !!shrunk,
        })}
      >
        <MaintainCountdown />
        <Announcement />
        {recursivelyRender}
      </header>
      {visibleModal && (
        <NfitifyModalComponent
          visible={visibleModal}
          handleOnCancel={onCloseModal}
          wrapClassName="header__modal connect-wallet"
          width={545}
        >
          <ConnectWallet
            showPopupMetamaskModal={showPopupMetamaskModal}
            hidePopupMetamaskModal={hidePopupMetamaskModal}
            onHideModal={onCloseModal}
            onOpenModalVerifySuccess={onOpenModalVerifySuccess}
          />
        </NfitifyModalComponent>
      )}

      <NfitifyModalComponent
        showIconClose={false}
        visible={visibleMyAccountModal}
        wrapClassName="header__modal"
        width={545}
        destroyOnClose
      >
        <MyAccountModal onSkipUpdateAccount={onSkipUpdateAccount} toggleModal={toggleMyAccountModal} />
      </NfitifyModalComponent>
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

      <NfitifyModalComponent
        showIconClose={true}
        visible={visibleVerifySuccess}
        wrapClassName="header__modal"
        width={545}
        destroyOnClose
        handleOnCancel={onCloseModalVerifySuccess}
      >
        <div className="verify-email-success">
          <div className="verify-title">{t('login.verifyEmail')}</div>
          <img src={IconSuccess} alt="icon-label" className="success-icon" />
          <div className="success-description">{t('login.verifySuccess')}</div>
        </div>
      </NfitifyModalComponent>
    </>
  );
};

export default Header;
