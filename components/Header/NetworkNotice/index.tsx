import { useEffect } from 'react';
import { useTranslation } from 'next-i18next';
import { Typography, Spin } from 'antd';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { CURRENT_WALLET } from '@common//constant';
import { selectCurrentWallet } from 'redux/home/selector';
import { requestSupportNetwork } from 'utils/setupNetwork';
import LoadingIcon from '@components//LoadingIcon';

const { Paragraph } = Typography;

type NetworkNoticeProps = {};

const NetworkNotice: React.FC<NetworkNoticeProps> = ({}) => {
  const { t } = useTranslation();
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);

  const currentWallet = useAppSelector(selectCurrentWallet);
  const { value: storeNetworkType } = useAppSelector(selectStoreNetworkInfo) || {};

  useEffect(() => {
    const switchNetwork = async () => {
      try {
        if (currentWallet === CURRENT_WALLET.METAMASK) {
          await requestSupportNetwork(currentWallet, storeNetworkType);
        }
      } catch (error: any) {}
    };

    switchNetwork();
  }, []);

  return (
    <div className="network_notice">
      <Paragraph className="title">{t('header.network_notice_title')}</Paragraph>
      <span
        dangerouslySetInnerHTML={{
          __html: t('header.network_notice_desc', { networkName: storeNetworkInfo?.name }),
        }}
        className="desc"
      />
      <Spin indicator={<LoadingIcon />} style={{ display: 'block', marginTop: 24 }} />
    </div>
  );
};

export default NetworkNotice;
