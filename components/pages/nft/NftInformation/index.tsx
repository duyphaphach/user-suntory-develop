import { Col, Collapse, Row } from 'antd';
import { Tooltip } from 'antd';
import { FC, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import DOMPurify from 'isomorphic-dompurify';
import { isEmpty } from 'lodash';

import { getMetaDataList, getViewContractAddressLink } from 'utils';
import { META_DATA_TYPE } from '@common//constant';
import { QuestionCircleOutlined } from '@ant-design/icons';

import DefaultAvatar from 'public/svg/default_avatar.svg';
import EllipsisText from '@components//EllipsisText';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreName, selectStoreNetworkInfo } from 'redux/config/selector';
import ExpandIcon from 'public/svg/expand_icon';
import CollapseIcon from 'public/svg/collapse_icon';
import MetaPropsPreview from './MetaPropsPreview';
import MetaLevelsPreview from './MetaStatsPreview';
import MetaBoostsPreview from './MetaBoostsPreview';
import MetaDatePreview from './MetaDatePreview';
import { renderSocialLink } from './renderSocialLink';
import SeriesContentTable from './SeriesContentTable';
import { selectIsCardanoChain } from 'redux/preference/selector';
import ChainInfoCardano from './ChainInfoCardano';
import ChainInfoEVM from './ChainInfoEVM';
import WhitelistTab from '@components//WhitelistTab';

const { Panel } = Collapse;

const NFT_COLLAPSE_ITEM_KEY = {
  DESCRIPTION: 'DESCRIPTION',
  ARTIST: 'ARTIST',
  CHAIN_INFO: 'CHAIN_INFO',
  PROPERTIES: 'PROPERTIES',
  LEVEL: 'LEVEL',
  STATS: 'STATS',
  BOOSTS: 'BOOSTS',
  DATE: 'DATE',
  SERIES_CONTENT: 'SERIES_CONTENT',
  CONDITIONS: 'CONDITIONS',
};

export const NoInformationComponent = ({ title = '' }) => {
  return (
    <>
      <span className="text-no-answer">N/A</span>
      <Tooltip title={title} overlayClassName="no-information-tooltip ant-tooltip-white" placement="rightBottom">
        <QuestionCircleOutlined />
      </Tooltip>
    </>
  );
};
const NftInformation: FC<{ nft: any; className?: string; isBox?: boolean }> = ({ nft, isBox }) => {
  const { t } = useTranslation('common');
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const storeName = useAppSelector(selectStoreName);

  const contractAddress = nft?.collection?.contractAddress;
  const linkContractAddress = getViewContractAddressLink(contractAddress, storeNetworkInfo?.url, isCardanoChain);
  const tokenIdShow = nft?.tokenIdDecimal;
  const whitelistId = nft?.sellOrder?.whitelistId;

  const tabList = [
    {
      title: t('common.description'),
      key: NFT_COLLAPSE_ITEM_KEY.DESCRIPTION,
      data: [1],
      content: (
        <div
          className="collapse_child nft-description"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(nft?.description || ''),
          }}
        />
      ),
    },
    {
      title: t('nft_detail.text_about_artist'),
      key: NFT_COLLAPSE_ITEM_KEY.ARTIST,
      data: [1],
      content: (
        <div className="collapse_child">
          <Row justify="space-between" align="middle" gutter={[16, 16]}>
            <Col>
              <div className="artist-top">
                <div className="artist-avatar">
                  <img src={nft?.userInfo?.artistAvatarUrl || DefaultAvatar} alt={nft?.userInfo?.artistNickName} />
                </div>
                <EllipsisText text={nft?.userInfo?.artistNickName || storeName || ''} className="artist-name" />
              </div>
            </Col>
            <Col>
              <div className="artist-social">{nft?.userInfo?.socialLinks?.map(renderSocialLink)}</div>
            </Col>
          </Row>

          <div
            className="artist-description"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(nft?.userInfo?.artistBio || ''),
            }}
          ></div>
        </div>
      ),
    },
    {
      title: t('nft_detail.text_chain_information'),
      key: NFT_COLLAPSE_ITEM_KEY.CHAIN_INFO,
      data: [1],
      hidden: isBox,
      content: isCardanoChain ? (
        <ChainInfoCardano
          storeNetworkInfo={storeNetworkInfo}
          nft={nft}
          contractAddress={contractAddress}
          tokenIdShow={tokenIdShow}
          linkContractAddress={linkContractAddress}
        />
      ) : (
        <ChainInfoEVM
          storeNetworkInfo={storeNetworkInfo}
          nft={nft}
          contractAddress={contractAddress}
          linkContractAddress={linkContractAddress}
        />
      ),
    },
    {
      title: 'Conditions',
      key: NFT_COLLAPSE_ITEM_KEY.CONDITIONS,
      data: whitelistId,
      content: whitelistId && <WhitelistTab whitelistId={whitelistId} />,
    },
    {
      title: t('nft_detail.properties'),
      key: NFT_COLLAPSE_ITEM_KEY.PROPERTIES,
      data: getMetaDataList(META_DATA_TYPE.PROPS.value, nft?.attributes),
      content: (
        <div className="collapse_child">
          <MetaPropsPreview data={getMetaDataList(META_DATA_TYPE.PROPS.value, nft?.attributes)} />
        </div>
      ),
    },
    {
      title: t('nft_detail.levels'),
      key: NFT_COLLAPSE_ITEM_KEY.LEVEL,
      data: getMetaDataList(META_DATA_TYPE.LEVELS.value, nft?.attributes),
      content: (
        <div className="collapse_child">
          <MetaLevelsPreview data={getMetaDataList(META_DATA_TYPE.LEVELS.value, nft?.attributes)} progressBar />
        </div>
      ),
    },
    {
      title: t('nft_detail.stats'),
      key: NFT_COLLAPSE_ITEM_KEY.STATS,
      data: getMetaDataList(META_DATA_TYPE.STATS.value, nft?.attributes),
      content: (
        <div className="collapse_child">
          <MetaLevelsPreview data={getMetaDataList(META_DATA_TYPE.STATS.value, nft?.attributes)} />
        </div>
      ),
    },
    {
      title: t('nft_detail.boosts'),
      key: NFT_COLLAPSE_ITEM_KEY.BOOSTS,
      data: getMetaDataList(META_DATA_TYPE.BOOSTS.value, nft?.attributes),
      content: (
        <div className="collapse_child">
          <MetaBoostsPreview data={getMetaDataList(META_DATA_TYPE.BOOSTS.value, nft?.attributes)} />
        </div>
      ),
    },
    {
      title: t('nft_detail.date'),
      key: NFT_COLLAPSE_ITEM_KEY.DATE,
      data: getMetaDataList(META_DATA_TYPE.DATE.value, nft?.attributes),
      content: (
        <div className="collapse_child">
          <MetaDatePreview data={getMetaDataList(META_DATA_TYPE.DATE.value, nft?.attributes)} />
        </div>
      ),
    },
    {
      title: t('box.seriesContent'),
      key: NFT_COLLAPSE_ITEM_KEY.SERIES_CONTENT,
      data: [1],
      hidden: !isBox,
      content: (
        <div className="collapse_child">
          <SeriesContentTable seriesContent={nft?.seriesContent} />
        </div>
      ),
    },
  ];
  const renderExpandIcon = (panelProps: any) => (
    <div className="collapse-list__expand-icon">{panelProps.isActive ? <CollapseIcon /> : <ExpandIcon />}</div>
  );

  return (
    <Collapse
      expandIcon={renderExpandIcon}
      className="collapse-list"
      defaultActiveKey={isBox ? NFT_COLLAPSE_ITEM_KEY.SERIES_CONTENT : NFT_COLLAPSE_ITEM_KEY.DESCRIPTION}
    >
      {tabList.map((item: any) => (
        <Fragment key={item?.key}>
          {!isEmpty(item?.data) && !item.hidden && (
            <Panel key={item?.key} header={item?.title}>
              {item?.content}
            </Panel>
          )}
        </Fragment>
      ))}
    </Collapse>
  );
};
export default NftInformation;
