import { LIST_ITEM } from '@common//constant';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import { Tabs } from 'antd';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { FC } from 'react';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';
import MyBoxTab from './MyBoxTab';
import MyNftTab from './MyNftTab';

const { TabPane } = Tabs;

export const TABS_MY_NFT_KEY = {
  MY_NFT: 'nft',
  MY_BOX: 'mystery-box',
};

export const renderNFTEdition = (t: any, value: number, isBox?: any) => {
  if (isBox) {
    return value > 1 ? `${t('box.editions', { amount: value })}` : `${t('box.edition', { amount: value })}`;
  }
  return value > 1
    ? `${t('nft_detail.text_nft_editions', { value })}`
    : `${t('nft_detail.text_nft_edition', { value })}`;
};

const MyNFT: FC<any> = () => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { nftType } = router.query;
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const store = useAppSelector(selectStoreInfo);
  const onChangeTab = (nftType: any) => {
    router.push(
      {
        pathname: handleDynamicUrl(store?.domain, WEB_URL.PROFILE),
        query: { tab: LIST_ITEM.MY_NFT, nftType },
      },
      undefined,
      { shallow: true },
    );
  };

  return (
    <Tabs
      onChange={onChangeTab}
      className="profile-tab"
      defaultActiveKey={(nftType as string) || TABS_MY_NFT_KEY.MY_NFT}
      tabBarGutter={48}
    >
      <TabPane tab={t('header.profile_myNft')} key={TABS_MY_NFT_KEY.MY_NFT}>
        <MyNftTab />
      </TabPane>
      {/* {!isCardanoChain && (
        <TabPane tab={t('box.myBox')} key={TABS_MY_NFT_KEY.MY_BOX}>
          <MyBoxTab />
        </TabPane>
      )} */}
    </Tabs>
  );
};

export default MyNFT;
