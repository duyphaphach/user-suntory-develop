import { Tabs } from 'antd';
import { useTranslation } from 'react-i18next';
import cx from 'classnames';

import ListNftOffer from './ListNftOffer';
import ListNftOwner from './ListNftOwner';

const { TabPane } = Tabs;

const NFT_SELLING_INFO_TAB = {
  OWNER: 'OWNER',
  // OFFER: 'offer',
};

const NftSellingInfo = ({
  nft,
  token,
  toggleBuyNowFromResell,
  toggleConnectWalletModal,
  useResellInsteadDefault,
  isCardanoChain,
}: {
  nft: any;
  token?: string;
  toggleBuyNowFromResell: any;
  toggleConnectWalletModal: any;
  useResellInsteadDefault?: boolean;
  isCardanoChain?: boolean;
}) => {
  const { t } = useTranslation('common');
  return (
    <Tabs
      defaultActiveKey={NFT_SELLING_INFO_TAB.OWNER}
      className={cx('nft__selling-info', {
        hidden: isCardanoChain,
      })}
    >
      <TabPane tab={t('nft_detail.owner')} key={NFT_SELLING_INFO_TAB.OWNER}>
        <ListNftOwner
          nft={nft}
          token={token}
          toggleBuyNowFromResell={toggleBuyNowFromResell}
          toggleConnectWalletModal={toggleConnectWalletModal}
          useResellInsteadDefault={useResellInsteadDefault}
        />
      </TabPane>
      {/* <TabPane tab={t('nft_detail.title_offers')} key={NFT_SELLING_INFO_TAB.OFFER}>
        <ListNftOffer nft={nft} />
      </TabPane> */}
    </Tabs>
  );
};

export default NftSellingInfo;
