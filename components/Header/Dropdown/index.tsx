import { useCallback } from 'react';
import { Menu } from 'antd';
import { useWeb3React } from '@web3-react/core';
import { LIST_ITEM } from 'common/constant';

import Router, { useRouter } from 'next/router';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { useTranslation } from 'next-i18next';
import { logout } from 'redux/home/slice';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';
import { deactivateConnect } from '@common//customHook';

const { Item } = Menu;

type DropDownProps = { toggleDrawer: any };

const DropDown: React.FC<DropDownProps> = ({ toggleDrawer }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const store = useAppSelector(selectStoreInfo);
  const { locale } = router;
  const dispatch = useAppDispatch();
  // const { active, error, deactivate } = useWeb3React();
  const { isActive, connector } = useWeb3React();
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const goToProfile = useCallback((tab: string) => {
    toggleDrawer();
    return Router.push(
      {
        pathname: handleDynamicUrl(store?.domain, `${WEB_URL.PROFILE}`),
        query: { tab },
      },
      undefined,
      { locale },
    );
  }, []);

  return (
    <div>
      <Menu className="header__menu account__menu-mobile">
        <Item key="0" className="item" onClick={() => goToProfile(LIST_ITEM.MY_ACCOUNT)}>
          <a>{t('header.profile_myAccount')}</a>
        </Item>
        {/* {!isCardanoChain && (
          <Item key="1" className="item" onClick={() => goToProfile(LIST_ITEM.MY_OFFER)}>
            <a>{t('header.profile_myOffer')}</a>
          </Item>
        )} */}
        <Item key="2" className="item" onClick={() => goToProfile(LIST_ITEM.PURCHASE_HISTORY)}>
          <a>{t('header.history')}</a>
        </Item>
        <Item key="3" className="item" onClick={() => goToProfile(LIST_ITEM.MY_NFT)}>
          <a>{t('header.profile_myNft')}</a>
        </Item>
        <Item
          key="4"
          className="item"
          onClick={(): any => {
            if (isActive) {
              // deactivate();
              deactivateConnect(connector);
            }
            dispatch(logout());
          }}
        >
          <a>{t('header.profile_disconnect')}</a>
        </Item>
      </Menu>
    </div>
  );
};

export default DropDown;
