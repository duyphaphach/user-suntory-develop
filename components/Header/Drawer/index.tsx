import CloseIcon from 'public/svg/home_close';
import { ChainIdSupportWeb2, WIDTH_DRAWER } from 'common/constant';
import MenuTop from '../MenuTop';
import { Col, Drawer, Image, Row } from 'antd';
import { MouseEventHandler, useEffect, useState } from 'react';
import NfitifyLogoComponent from '@components//Base/Logo';
import NfityButtonComponent from '@components//Base/Button';
import SearchIcon from 'public/svg/icon_search_light.svg';
import cx from 'classnames';
import SearchBar from '@components//Base/Searchbar';
import { useAppSelector } from 'common/customHook/store';
import DropDown from '../Dropdown';
import Paragraph from 'antd/lib/typography/Paragraph';
import { useTranslation } from 'react-i18next';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { defaultButton, darkButton } from '@common//constant/buttonConfig';
import { selectChainId, selectStoreInfo } from 'redux/preference/selector';
import { checkCustomTheme } from 'utils';
import { useRouter } from 'next/router';
export interface NavigationItem {
  key: string;
  text: string;
  link: string;
  isHash: boolean;
  children: NavigationItem[];
}

type DrawerProps = {
  handleRedirectHomePage: (hash: any) => void;
  visible: boolean;
  toggleDrawer: MouseEventHandler<HTMLImageElement>;
  navigation: NavigationItem[];
  footerSection?: any;
  onClose: () => void;
  data: any;
  onClick: (type: string) => void;
};
const DrawerMenu: React.FC<DrawerProps> = ({
  handleRedirectHomePage,
  visible,
  toggleDrawer,
  navigation,
  onClose,
  data,
  onClick,
}) => {
  const router = useRouter();
  const { asPath } = router;
  const [isSearchMode, setIsSearchMode] = useState(false);
  const token = useAppSelector((state) => state.AuthenSlice?.token);
  const store = useAppSelector(selectStoreInfo);

  const { t } = useTranslation();
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const isCustomTheme = checkCustomTheme(asPath);

  const chainId: number = useAppSelector(selectChainId);
  const textLogin = t('common.login');

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'visible';
    }
  }, [visible]);

  return (
    <Drawer
      visible={visible}
      className={cx('menu__drawer', {
        open: !!isSearchMode,
      })}
      width={WIDTH_DRAWER.WIDTH_340}
      placement="right"
      closable={false}
      onClose={onClose}
    >
      <div className="menu__drawer-top">
        <div className="head">
          {!token && <NfitifyLogoComponent data={data} />}
          {token && (
            <Row gutter={8} align="middle" className="menu-top__mobile">
              <Col>
                <img className="menu-top__mobile__logo" src={storeNetworkInfo?.icon} />
              </Col>
              <Col>
                <div className="menu-top__mobile__content">
                  <Paragraph className="menu-top__mobile__connected">{t('header.connect')}</Paragraph>
                  <Paragraph className="menu-top__mobile__chain">{storeNetworkInfo?.name}</Paragraph>
                </div>
              </Col>
            </Row>
          )}
          <CloseIcon onClick={toggleDrawer} />
        </div>
      </div>
      <div className="menu__drawer-bottom">
        <div className="menu__drawer-bottom-wrapper">
          <MenuTop handleRedirectHomePage={handleRedirectHomePage} navigation={navigation} mode="inline" />
          {token && <DropDown toggleDrawer={toggleDrawer} />}
          <div className="menu__drawer-footer">
            <NfityButtonComponent
              handleOnClick={() => setIsSearchMode(true)}
              data={{
                ...darkButton,
                type: 'Button',
              }}
            >
              <Image preview={false} src={SearchIcon} alt="Search" /> {t('common.search')}
            </NfityButtonComponent>
            {!token && (
              <NfityButtonComponent
                handleOnClick={onClick}
                data={{
                  ...defaultButton,
                  type: 'Button',
                  fontWeight: '600',
                  lineHeight: 16,
                }}
                className={isCustomTheme ? 'lagrange-login-btn' : ''}
              >
                {ChainIdSupportWeb2.includes(chainId) ? textLogin : t('common.connectWallet')}
              </NfityButtonComponent>
            )}
          </div>
        </div>
        <div className="menu__drawer-search">
          <SearchBar placeholder="Name" onCloseDrawer={onClose} focusOut={() => setIsSearchMode(false)} />
        </div>
      </div>
    </Drawer>
  );
};

export default DrawerMenu;
