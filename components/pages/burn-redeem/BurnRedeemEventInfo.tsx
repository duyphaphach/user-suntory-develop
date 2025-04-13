import ListItem from '@components//Base/ListItem';
import cx from 'classnames';
import { Col, Row, Tabs } from 'antd';
import { useTranslation } from 'react-i18next';
import EllipsisText from '@components//EllipsisText';
import WhitelistTab from '@components//WhitelistTab';

const { TabPane } = Tabs;

const BurnRedeemEventInfo = ({ data, isGameTheme }: any) => {
  const { t } = useTranslation();

  const { burnNfts, description, redeemNfts, whitelistId } = data || {};

  const renderCustomCardInfo = (info: any, quantityText: string) => {
    const { name, quantity } = info || {};

    return (
      <div className="airdrop-info-tab__airdrop-nft__item__info">
        <EllipsisText className="airdrop-info-tab__airdrop-nft__item__info__nft-name" text={name} />
        <div className="airdrop-info-tab__airdrop-nft__item__info__nft-quantity">{t(quantityText, { quantity })}</div>
      </div>
    );
  };

  return (
    <div
      className={cx('airdrop-info-tab', {
        'game-theme__airdrop-info-tab': isGameTheme,
        'common__airdrop-info-tab': !isGameTheme,
      })}
    >
      <Tabs defaultActiveKey="1" onChange={() => {}}>
        <TabPane tab={t('common.description')} key="1">
          <div className="airdrop-info-tab__desc" dangerouslySetInnerHTML={{ __html: description }} />
        </TabPane>
        <TabPane tab={t('redeem.burnNFT')} key="2">
          <Row gutter={[15, 15]} wrap={true} className="airdrop-info-tab__airdrop-nft">
            {burnNfts?.map((item: any, index: number) => {
              const { name, quantity } = item || {};

              return (
                <Col key={index} xs={24} sm={12} md={8} lg={8} xl={6} className="airdrop-info-tab__airdrop-nft__item">
                  <ListItem
                    customRenderCardInfo={renderCustomCardInfo({ name, quantity }, 'redeem.burnQuantity')}
                    item={item}
                    isHighlight
                    noBackground
                  />
                </Col>
              );
            })}
          </Row>
        </TabPane>
        <TabPane tab={t('redeem.redeemNft')} key="3">
          <Row gutter={[15, 15]} wrap={true} className="airdrop-info-tab__airdrop-nft">
            {[redeemNfts || null]?.map((item: any, index: number) => {
              const { name, quantity } = item || {};

              return (
                <Col key={index} xs={24} sm={12} md={8} lg={8} xl={6} className="airdrop-info-tab__airdrop-nft__item">
                  <ListItem
                    customRenderCardInfo={renderCustomCardInfo({ name, quantity }, 'redeem.redeemQuantity')}
                    item={item}
                    isHighlight
                    noBackground
                  />
                </Col>
              );
            })}
          </Row>
        </TabPane>
        {whitelistId && (
          <TabPane tab="Conditions" key="4">
            <WhitelistTab whitelistId={whitelistId} />
          </TabPane>
        )}
      </Tabs>
    </div>
  );
};

export default BurnRedeemEventInfo;
