import { LIST_ITEM } from '@common//constant';
import { defaultButton } from '@common//constant/buttonConfig';
import { WEB_URL } from '@common//constant/url';
import NfityButtonComponent from '@components//Base/Button';
import { Typography } from 'antd';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { TABS_MY_NFT_KEY } from '../../profile/myNFT';
const { Title } = Typography;
import cx from 'classnames';
import MyNftCard from '../../profile/myNFT/MyNftCard';

interface ClaimSuccessProps {
  data: any;
}

const ClaimSuccess = ({ data }: ClaimSuccessProps) => {
  const { t } = useTranslation('common');
  return (
    <div className="modal-claim-success__content">
      <Title level={5}>{t('box.congrats')}</Title>
      <div className="center text-subtitle--normal">{t('claim.successDes')}</div>
      <div className={cx('modal-claim-success__list mt-24', { 'grid-3': data.length > 1 })}>
        {data.map(({ name, imageUrl, urlCode, fileType }: any, index: any) => (
          <MyNftCard
            key={index}
            noBorder
            type="claimed-nft"
            item={{
              name,
              urlCode,
              imageUrl,
              fileType,
            }}
          />
        ))}
      </div>
      <div className="modal-claim-success__cta">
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
    </div>
  );
};

export default ClaimSuccess;
