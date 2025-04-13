import { useTranslation } from 'next-i18next';
import { Typography, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import IconNamiWallet from 'public/svg/icon_nami_wallet.svg';
import IconDownload from 'public/svg/icon_download';
import Link from 'next/link';
import NfitifyModalComponent from 'components/Base/Modal';
import { NAMI_WALLET_DEEPLINK } from 'common/constant';

const { Paragraph, Text } = Typography;

type ModalNamiWalletProp = {
  visible: boolean;
  onClose?: any;
  isInstalled?: boolean;
};

const ModalNamiWallet: React.FC<ModalNamiWalletProp> = ({ isInstalled, visible, onClose }) => {
  const { t } = useTranslation();

  return (
    <NfitifyModalComponent
      showIconClose={!isInstalled}
      visible={visible}
      handleOnCancel={onClose}
      wrapClassName="header__modal"
      width={545}
      destroyOnClose
    >
      <div className="popup_metamask">
        {isInstalled ? (
          <div className={'connect_metamask'}>
            <Paragraph className="title">{t('header.connectNamiTitle')}</Paragraph>
            <img src={IconNamiWallet} alt={'icon-nami'} />
            <Spin indicator={<LoadingOutlined style={{ fontSize: 36 }} spin />} />
          </div>
        ) : (
          <div className={'metamask_notfound'}>
            <Paragraph className="title">{t('header.namiNotFound')}</Paragraph>
            <img src={IconNamiWallet} alt={'icon-nami'} />
            <Text className="hint">{t('header.namiHint')}</Text>
            <Link href="">
              <a target="_blank" href={`${NAMI_WALLET_DEEPLINK}`} className="link" rel="noreferrer">
                <IconDownload />
                {t('header.downloadNami')}
              </a>
            </Link>
          </div>
        )}
      </div>
    </NfitifyModalComponent>
  );
};

export default ModalNamiWallet;
