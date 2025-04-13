import { Tabs } from 'antd';
import { useTranslation } from 'react-i18next';
import ListBid from './ListBid';

const { TabPane } = Tabs;

const BidTable = ({ nft }: { nft: any }) => {
  const { t } = useTranslation('common');
  return (
    <Tabs className="nft__selling-info">
      <TabPane tab={t('bid.bidHistory')} key="1">
        <ListBid nft={nft} />
      </TabPane>
    </Tabs>
  );
};

export default BidTable;
