import { LIST_ITEM } from '@common//constant';
import { defaultButton } from '@common//constant/buttonConfig';
import { WEB_URL } from '@common//constant/url';
import NfityButtonComponent from '@components//Base/Button';
import { TABS_MY_NFT_KEY } from '@components//pages/profile/myNFT';
import { Typography } from 'antd';
import Link from 'next/link';
import React from 'react';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

interface IProps {
  data: any;
}

const BurnToRedeemSuccess: React.FC<IProps> = ({ data }) => {
  const { t } = useTranslation();

  return (
    <div className="redeem-success">
      <Title level={5}>{t('redeem.congratulation')}</Title>
      <div className="center text-subtitle--normal">{t('redeem.congratulationDesc')}</div>
      <div className="nft-redeem">
        <Link href={`${WEB_URL.NFT}/${data?.urlCode}`}>
          <a target="_blank">
            <img src={data?.imageUrl} alt="" className="nft-redeem__img" />
          </a>
        </Link>
        <div className="nft-redeem__name">
          <Link href={`${WEB_URL.NFT}/${data?.urlCode}`}>
            <a target="_blank">
              <span className="nft-redeem__name--ellipsis">{data?.name}</span>
            </a>
          </Link>
          <span>{`x${data?.totalRedeemed}`}</span>
        </div>
      </div>
      <NfityButtonComponent
        data={{
          ...defaultButton,
          fontSize: 16,
        }}
        className="mt-4 w-100"
      >
        <Link href={`${WEB_URL.PROFILE}?tab=${LIST_ITEM.MY_NFT}&nftType=${TABS_MY_NFT_KEY.MY_NFT}`}>
          <a>{t('claim.goToMyNft')}</a>
        </Link>
      </NfityButtonComponent>
    </div>
  );
};

export default BurnToRedeemSuccess;
