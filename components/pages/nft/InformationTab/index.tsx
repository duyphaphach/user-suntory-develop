import MyTypography, { TypographyCopyable } from '@components//Typography';
import { Image, Tooltip } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

import { convertAddressToDisplayValue, getViewContractAddressLink, replaceHtmlEntities } from 'utils';
import { SELL_ORDER_STATUS } from '@common//constant';
import NfityButtonComponent from '@components//Base/Button';
import { ArrowUpOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import TabsComponent from '@components//Tabs';
import Twitter from 'public/svg/Twitter.svg';
import Medium from 'public/svg/Medium.svg';
import Website from 'public/svg/iconWebsite.svg';
import Youtube from 'public/svg/Youtube.svg';
import Instagram from 'public/svg/InstagramSquare.svg';
import Facebook from 'public/svg/Facebook.svg';
import DefaultAvatar from 'public/svg/default_avatar.svg';
import EllipsisText from '@components//EllipsisText';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { defaultButton } from '@common//constant/buttonConfig';

const NoInformationComponent = ({ title = '' }) => {
  return (
    <>
      <span className="text-no-answer">N/A</span>
      <Tooltip title={title} overlayClassName="no-information-tooltip ant-tooltip-white" placement="rightBottom">
        <QuestionCircleOutlined />
      </Tooltip>
    </>
  );
};
const InformationTab: FC<{ nft: any; className?: string; noDescription?: boolean }> = ({
  nft,
  noDescription,
  ...props
}) => {
  const { t } = useTranslation('common');
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const contractAddress = nft?.collection?.contractAddress;

  const linkContractAddress = getViewContractAddressLink(contractAddress, storeNetworkInfo?.url);
  const tokenIdShow = nft?.tokenIdDecimal;

  const renderSocialLink = (link: any, index: number) => {
    const { type, url } = link;
    switch (type) {
      case 'youtube':
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Youtube} alt={type} className="artist-social__logo" />
          </a>
        );
      case 'instagram':
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Instagram} alt={type} className="artist-social__logo" />
          </a>
        );
      case 'facebook':
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Facebook} alt={type} className="artist-social__logo" />
          </a>
        );
      case 'twitter':
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Twitter} alt={type} className="artist-social__logo" />
          </a>
        );
      case 'medium':
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Medium} alt={type} className="artist-social__logo" />
          </a>
        );
      case 'website':
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Website} alt={type} className="artist-social__logo" />
          </a>
        );

      default:
        return (
          <a target="_blank" href={url} rel="noreferrer" key={index}>
            <img src={Website} alt={type} />
          </a>
        );
    }
  };

  const tabList = [
    {
      title: t('nft_detail.text_description'),
      key: 1,
      content: (
        <div
          className="tabs__1 tabs__child"
          dangerouslySetInnerHTML={{ __html: replaceHtmlEntities(nft?.description) }}
        ></div>
      ),
    },
    {
      title: t('nft_detail.text_about_artist'),
      key: 3,
      content: (
        <div className="tabs__3 tabs__child">
          <div className="artist-top">
            <div className="artist-avatar">
              <img src={nft?.userInfo?.artistAvatarUrl || DefaultAvatar} alt={nft?.userInfo?.artistNickName} />
            </div>
            <EllipsisText text={nft?.userInfo?.artistNickName || ''} className="artist-name" />
          </div>
          <div className="artist-social">{nft?.userInfo?.socialLinks?.map(renderSocialLink)}</div>
          <div
            className="artist-description"
            dangerouslySetInnerHTML={{
              __html: nft?.userInfo?.artistBio,
            }}
          ></div>
        </div>
      ),
    },
    {
      title: t('nft_detail.text_chain_information'),
      key: 2,
      content: (
        <div className="tabs__2 tabs__child">
          <div className="tabs__2__title">
            <Image src={storeNetworkInfo?.icon} preview={false} />
            <MyTypography type="subtitle1">{storeNetworkInfo?.name}</MyTypography>
          </div>
          <div className="tabs__2__content">
            <span className="label">{t('nft_detail.text_type')} </span>
            <span className="value">{nft?.chainInfo?.type}</span>
          </div>
          <div className="tabs__2__content">
            <span className="label">{t('nft_detail.text_contract_address')} </span>
            <span className="value value-address">
              {nft?.sellOrder && nft?.isMint ? (
                <TypographyCopyable
                  copyText={contractAddress}
                  displayText={convertAddressToDisplayValue(contractAddress)}
                  showTooltip
                />
              ) : (
                <NoInformationComponent title={t('nft_detail.tooltip_no_answer')} />
              )}
            </span>
          </div>
          <div className="tabs__2__content">
            <span className="label">{t('nft_detail.text_token_id')} </span>
            <span className="value">
              {nft?.sellOrder && nft?.isMint ? (
                <TypographyCopyable
                  copyText={tokenIdShow}
                  displayText={convertAddressToDisplayValue(tokenIdShow)}
                  showTooltip
                />
              ) : (
                <NoInformationComponent title={t('nft_detail.tooltip_no_answer')} />
              )}
            </span>
          </div>
          {nft?.status !== SELL_ORDER_STATUS.COMMING_SOON && nft?.isMint && (
            <div className="tabs__2__action">
              <NfityButtonComponent
                data={{
                  ...defaultButton,
                  fontSize: 16,
                }}
              >
                <a href={linkContractAddress} target="_blank" rel="noreferrer">
                  {t('nft_detail.button_view_on_bsc_scan', { explorerName: storeNetworkInfo?.explorerName })}{' '}
                  <ArrowUpOutlined />
                </a>
              </NfityButtonComponent>
              {nft?.ipfsUrl && (
                <NfityButtonComponent
                  data={{
                    ...defaultButton,
                    fontSize: 16,
                  }}
                >
                  <a href={nft?.ipfsUrl} target="_blank" rel="noreferrer">
                    {t('nft_detail.button_view_on_ipfs')} <ArrowUpOutlined />
                  </a>
                </NfityButtonComponent>
              )}
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <TabsComponent
      {...props}
      tabs={noDescription ? tabList.filter((tab: any, index: number) => index !== 0) : tabList}
    />
  );
};

export default InformationTab;
