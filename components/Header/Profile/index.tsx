import { FC, useEffect, useCallback } from 'react';
import Router, { useRouter } from 'next/router';
import { useWeb3React } from '@web3-react/core';
import { logout } from 'redux/home/slice';
import { Dropdown, Avatar, Menu, Typography } from 'antd';
import { convertAddressToDisplayValue, getLinkImgUrl } from 'utils';
import { useTranslation } from 'next-i18next';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { CURRENT_WALLET, DEFAULT_USER_NAME, LIST_ITEM } from '@common//constant';
import { formatAddress } from 'utils/helpers';
import { selectPreviewMode } from 'redux/preview/selector';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import iconUser from 'public/svg/icon_user.svg';
import iconPurchase from 'public/svg/icon_purchase.svg';
import iconDisconnect from 'public/svg/icon_disconnect.svg';
import iconLogoBalance from 'public/svg/logo_balance.svg';
import IconMyNFT from 'public/svg/icon_my_nft.svg';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import MenuText from '@components//MenuText';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';
import { deactivateConnect } from '@common//customHook';

const { Text, Paragraph } = Typography;
const { Item } = Menu;

type ProfileProps = {
  token?: any;
  onCloseModal: () => void;
  balance?: number;
  onVisibleChange?: (visible: boolean) => void;
  loading?: boolean;
};

const Profile: FC<ProfileProps> = ({ token, onCloseModal, onVisibleChange }) => {
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const { t } = useTranslation('common');
  const router = useRouter();
  const store = useAppSelector(selectStoreInfo);
  const { locale } = router;
  const dispatch = useAppDispatch();
  // const { active, deactivate, error } = useWeb3React();
  const { isActive, connector } = useWeb3React();

  const address = useAppSelector((state) => state.AuthenSlice?.address);
  const account: any = useAppSelector((state) => state.profileSlice.account);
  const previewMode: any = useAppSelector(selectPreviewMode);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const PREFIX_ADDRESS_LENGTH = isCardanoChain ? 3 : 6;

  useEffect(() => {
    if (previewMode) {
      if (isActive) {
        deactivateConnect(connector);
      }
      dispatch(logout());
    }
  }, [previewMode]);

  useEffect(() => {
    if (token) {
      onCloseModal();
    }
  }, [token]);

  const goToProfile = useCallback((tab: string) => {
    return Router.push(
      {
        pathname: handleDynamicUrl(store?.domain, `${WEB_URL.PROFILE}`),
        query: { tab },
      },
      undefined,
      { locale },
    );
  }, []);

  const formatUsername = (value: string) => {
    if (!value || value === DEFAULT_USER_NAME) {
      if (currentWallet === CURRENT_WALLET.WEB2) {
        return account?.email;
      } else {
        return formatAddress(account?.networkAddress, PREFIX_ADDRESS_LENGTH);
      }
    }

    return value;
  };

  const menu = (
    <Menu className="header__menu">
      <MenuText className="balance">
        {currentWallet !== CURRENT_WALLET.WEB2 && <img src={storeNetworkInfo?.icon} alt={iconLogoBalance} />}
        <div className="balance__price">
          {currentWallet !== CURRENT_WALLET.WEB2 && <Paragraph className="title">{t('header.connect')}</Paragraph>}
          <Paragraph className="price">
            {currentWallet === CURRENT_WALLET.WEB2 ? account?.username || account?.email : storeNetworkInfo?.name}
          </Paragraph>
        </div>
      </MenuText>
      <MenuText>
        <Paragraph className="address address__text" copyable={{ text: address }}>
          {convertAddressToDisplayValue(address, 15)}
        </Paragraph>
      </MenuText>
      <Item key="0" className="item" onClick={() => goToProfile(LIST_ITEM.MY_ACCOUNT)}>
        <a>
          <img src={iconUser} alt={iconUser} />
          {t('header.profile_myAccount')}
        </a>
      </Item>
      {/* {!isCardanoChain && (
        <Item key="1" className="item" onClick={() => goToProfile(LIST_ITEM.MY_OFFER)}>
          <a>
            <img src={iconSetting} alt={iconSetting} />
            {t('header.profile_myOffer')}
          </a>
        </Item>
      )} */}
      <Item key="2" className="item" onClick={() => goToProfile(LIST_ITEM.PURCHASE_HISTORY)}>
        <a>
          <img src={iconPurchase} alt={iconPurchase} />
          {t('header.history')}
        </a>
      </Item>
      <Item key="3" className="item" onClick={() => goToProfile(LIST_ITEM.MY_NFT)}>
        <a>
          <img src={IconMyNFT} alt={IconMyNFT} />
          {t('header.profile_myNft')}
        </a>
      </Item>
      <Item
        key="4"
        className="item"
        onClick={(): any => {
          deactivateConnect(connector);
          dispatch(logout());
        }}
      >
        <a>
          <img src={iconDisconnect} alt={iconDisconnect} />
          {t('header.profile_disconnect')}
        </a>
      </Item>
    </Menu>
  );

  return (
    <Dropdown
      overlay={menu}
      trigger={['click']}
      placement="bottomRight"
      getPopupContainer={(): any => document.querySelector('.header__profile')}
      onVisibleChange={onVisibleChange}
    >
      <div className="header__profile">
        <Avatar className="avatar" size={32} src={getLinkImgUrl(account?.avatarUrl)} />
        <Text className="name" title={account?.username}>
          {formatUsername(account?.username)}
        </Text>
      </div>
    </Dropdown>
  );
};

export default Profile;
