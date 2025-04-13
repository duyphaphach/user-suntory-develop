import { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { Typography, Spin } from 'antd';
import icon_metamask from 'public/svg/logo_metamask.svg';
import IconDownload from 'public/svg/icon_download';
import icon_walletconnect from 'public/svg/icon_walletconnect.svg';
import Link from 'next/link';
import { CURRENT_WALLET, METAMASK_DEEPLINK } from 'common/constant';
import { useAppSelector } from '@common//customHook/store';
import { selectCurrentWallet } from 'redux/home/selector';
import { useConnectWallet } from 'common/customHook';
import LoadingIcon from '@components//LoadingIcon';

const { Paragraph, Text } = Typography;

type PopupMetamaskProp = {};

const PopupMetamask: React.FC<PopupMetamaskProp> = ({}) => {
  const { t } = useTranslation();
  const { connectWalletConnect } = useConnectWallet();
  const [isEthereum, setIsEthereum] = useState(false);
  const currentWallet = useAppSelector(selectCurrentWallet);

  const activeWalletConnect = () => {
    connectWalletConnect();
  };

  useEffect(() => {
    if (window?.ethereum?.isMetaMask) {
      setIsEthereum(true);
    }
  }, []);

  return (
    <div className="popup_metamask">
      {currentWallet === CURRENT_WALLET.WALLET_CONNECT ? (
        <div className={'metamask_notfound'}>
          <Paragraph className="title">{t('header.walletconnect_not_found_title')}</Paragraph>
          <img src={icon_walletconnect} alt="" />
          <Text className="hint">{t('header.walletconnect_hint')}</Text>
          <Link href="">
            <a href="" className="link" onClick={activeWalletConnect} rel="noreferrer">
              {t('header.walletconnect_reconnect')}
            </a>
          </Link>
        </div>
      ) : isEthereum ? (
        <div className={'connect_metamask'}>
          <Paragraph className="title">{t('header.connecting_title')}</Paragraph>
          <img src={icon_metamask} alt="" />
          <Spin size={'large'} indicator={<LoadingIcon />} />
        </div>
      ) : (
        <div className={'metamask_notfound'}>
          <Paragraph className="title">{t('header.metamask_not_found_title')}</Paragraph>
          <img src={icon_metamask} alt="" />
          <Text className="hint">{t('header.modal_connectWallet_hint')}</Text>
          <Link href="">
            <a target="_blank" href={`${METAMASK_DEEPLINK}`} className="link" rel="noreferrer">
              <IconDownload />
              {t('header.modal_connectWallet_link')}
            </a>
          </Link>
        </div>
      )}
    </div>
  );
};

export default PopupMetamask;
