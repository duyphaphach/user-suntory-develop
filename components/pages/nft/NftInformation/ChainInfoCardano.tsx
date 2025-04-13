import { defaultButton } from '@common//constant/buttonConfig';
import NfityButtonComponent from '@components//Base/Button';
import MyTypography, { TypographyCopyable } from '@components//Typography';
import { Image, Space } from 'antd';
import { useTranslation } from 'react-i18next';
import { convertAddressToDisplayValue } from 'utils';
import { ArrowUpOutlined } from '@ant-design/icons';

const ChainInfoCardano = ({ storeNetworkInfo, nft, contractAddress, linkContractAddress }: any) => {
  const { t } = useTranslation('common');
  const { tokenId, fingerprint } = nft;
  return (
    <div className="tabs__2 collapse_child">
      <div className="tabs__2__title">
        <Image src={storeNetworkInfo?.icon} preview={false} />
        <MyTypography type="subtitle1">{storeNetworkInfo?.name}</MyTypography>
      </div>
      <div className="tabs__2__content">
        <span className="label">{t('nftCardano.policyId')} </span>
        <span className="value value-address">
          <TypographyCopyable
            copyText={contractAddress}
            displayText={convertAddressToDisplayValue(contractAddress)}
            showTooltip
          />
        </span>
      </div>
      <div className="tabs__2__content">
        <span className="label">{t('nftCardano.assetId')} </span>
        <span className="value value-address">
          <TypographyCopyable copyText={tokenId} displayText={convertAddressToDisplayValue(tokenId)} showTooltip />
        </span>
      </div>
      <div className="tabs__2__content">
        <span className="label">{t('nftCardano.fingerprint')} </span>
        <span className="value value-address">
          <TypographyCopyable
            copyText={fingerprint}
            displayText={convertAddressToDisplayValue(fingerprint)}
            showTooltip
          />
        </span>
      </div>
      <Space size={[16, 8]} className="tabs__2__action" wrap={true}>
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
      </Space>
    </div>
  );
};

export default ChainInfoCardano;
