import { Image, Spin, Typography } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import IconCheck from 'public/svg/iconCheckGreen.svg';
import IconClose from 'public/images/icon-close-circle.png';
import NfityButtonComponent from '@components//Base/Button';
import { FINISH_STATUS, LIST_ITEM } from '@common//constant';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { defaultButton, buttonSecondary } from '@common//constant/buttonConfig';
import LoadingIcon from '@components//LoadingIcon';
import { WEB_URL } from 'common/constant/url';
import { TABS_MY_NFT_KEY } from '@components//pages/profile/myNFT';
import Link from 'next/link';
import { selectIsCardanoChain } from 'redux/preference/selector';

const FinishModal: FC<any> = ({
  value,
  status,
  transactionHash,
  customText,
  showCustomText,
  isBox,
  isProcessingClaim,
}) => {
  const { t } = useTranslation('common');

  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const renderViewOnScan = () => (
    <NfityButtonComponent
      data={{
        ...defaultButton,
        fontSize: 16,
      }}
    >
      <a href={`${storeNetworkInfo?.url}/tx/${transactionHash}`} target="_blank" rel="noreferrer">
        {t('nft_detail.modal_step_5_button', { explorerName: storeNetworkInfo?.explorerName })}
      </a>
    </NfityButtonComponent>
  );

  if (isProcessingClaim) {
    return (
      <div className="finish">
        <Typography className="finish__title finish__title--lg">{t('nft_detail.modal_step_5_title')}</Typography>
        <Typography className="finish__description">
          {t('claim.proccessingDes', { networkName: storeNetworkInfo?.name })}
        </Typography>
        <Spin indicator={<LoadingIcon />} style={{ marginBottom: '32px' }} />
        {transactionHash && renderViewOnScan()}
      </div>
    );
  }

  return (
    <div className="finish">
      {status === FINISH_STATUS.PROCESSING && (
        <>
          <Typography className="finish__title finish__title--lg">{t('nft_detail.modal_step_5_title')}</Typography>
          {!showCustomText?.processing ? (
            <>
              <div className="finish__title finish__title--xs">
                <p>{t('nft_detail.modal_step_5_title_l1')}</p>
                <p>{t('nft_detail.modal_step_5_title_l2')}</p>
              </div>
              <Typography className="finish__description">
                {t('nft_detail.modal_step_5_description', { networkName: storeNetworkInfo?.name })}
              </Typography>
            </>
          ) : (
            <Typography className="finish__description">{customText?.processing}</Typography>
          )}
          <Spin indicator={<LoadingIcon />} style={{ marginBottom: '32px' }} />
        </>
      )}
      {status === FINISH_STATUS.SUCCESS && (
        <>
          <Typography className="finish__title">{t('nft_detail.modal_step_6_title_successed')}</Typography>
          {!showCustomText?.success ? (
            <div
              className="finish__description"
              dangerouslySetInnerHTML={{
                __html: isBox
                  ? t('box.checkTransaction', { explorerName: storeNetworkInfo?.explorerName })
                  : t('nft_detail.modal_step_6_description_successed'),
              }}
            />
          ) : (
            <Typography className="finish__description">{customText?.success}</Typography>
          )}
          <Image src={IconCheck} preview={false} className="finish__image" />
        </>
      )}
      {status === FINISH_STATUS.ERROR && (
        <>
          <Typography className="finish__title">{t('nft_detail.modal_step_6_failed')}</Typography>
          {!showCustomText?.error ? (
            <Typography className="finish__description">
              {t('nft_detail.modal_step_6_description_failed', { value })}
            </Typography>
          ) : (
            <Typography className="finish__description">{customText?.error}</Typography>
          )}
          <Image src={IconClose} preview={false} className="finish__image" />
        </>
      )}
      {transactionHash && renderViewOnScan()}

      {isBox && status === FINISH_STATUS.SUCCESS && (
        <NfityButtonComponent
          data={{
            ...buttonSecondary,
            fontSize: 16,
          }}
          className="mt-4"
        >
          <Link href={`${WEB_URL.PROFILE}?tab=${LIST_ITEM.MY_NFT}&nftType=${TABS_MY_NFT_KEY.MY_BOX}`}>
            <a>{t('box.goToMyNft')}</a>
          </Link>
        </NfityButtonComponent>
      )}
    </div>
  );
};

export default FinishModal;
