import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import { Tabs } from 'antd';
import PurchaseHistoryTab from './PurchaseHistoryTab';
import SalesHistoryTab from './SalesHistoryTabs';
import AirdropHistoryTab from './AirdropHistoryTab';
import { useAppSelector } from '@common//customHook/store';
import { selectIsCardanoChain } from 'redux/preference/selector';
import BurnRedeemTab from './BurnRedeemTab';

const { TabPane } = Tabs;
const TABS_KEY = {
  PURCHASE_TAB: '1',
  SALE_TAB: '2',
  AIRDROP_TAB: '3',
  BURN_REDEEM: '4',
};

const PurchaseHistory: FC<any> = () => {
  const { t } = useTranslation('common');
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  return (
    <div className="purchase-history">
      <Tabs className="profile-tab" defaultActiveKey={TABS_KEY.PURCHASE_TAB} tabBarGutter={48}>
        <TabPane tab={t('header.profile_purchaseHistory')} key={TABS_KEY.PURCHASE_TAB}>
          <PurchaseHistoryTab />
        </TabPane>
        {/* <TabPane tab={t('header.salesHistory')} key={TABS_KEY.SALE_TAB}>
          <SalesHistoryTab />
        </TabPane>
        {!isCardanoChain && (
          <TabPane tab={t('header.profile_airdropHistory')} key={TABS_KEY.AIRDROP_TAB}>
            <AirdropHistoryTab />
          </TabPane>
        )}
        <TabPane tab={t('redeem.burnRedeem')} key={TABS_KEY.BURN_REDEEM}>
          <BurnRedeemTab />
        </TabPane> */}
      </Tabs>
    </div>
  );
};

export default PurchaseHistory;
