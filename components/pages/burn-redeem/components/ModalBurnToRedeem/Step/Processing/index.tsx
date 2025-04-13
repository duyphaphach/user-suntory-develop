import LoadingIcon from '@components//LoadingIcon';
import { Spin, Typography } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { PROCESSING_STEP, STEP } from '../..';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreNetworkInfo } from 'redux/config/selector';

const { Title } = Typography;

type Keys = keyof typeof PROCESSING_STEP;
type IProcessing = typeof PROCESSING_STEP[Keys];

interface IProps {
  step: IProcessing;
  hash: string;
}

const Processing: React.FC<IProps> = ({ step, hash }) => {
  const { t } = useTranslation();

  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);

  const getContent = () => {
    switch (step) {
      case STEP.APPROVE_NFT_PROCESSING:
        return {
          title: t('resell.approveAccessNftTitle'),
          description: t('redeem.approveAccessNftDesc'),
        };
      case STEP.REDEEM_COMPLETING:
        return {
          title: t('nft_detail.modal_step_4_title'),
          description: t('redeem.completingDesc'),
        };
      default:
        // redeem processing
        return {
          title: t('nft_detail.modal_step_5_title'),
          description: t('redeem.processingTransaction', { network: storeNetworkInfo?.name }),
        };
    }
  };

  const renderViewOnScan = () => (
    <NfityButtonComponent
      data={{
        ...defaultButton,
        fontSize: 16,
      }}
    >
      <a href={`${storeNetworkInfo?.url}/tx/${hash}`} target="_blank" rel="noreferrer">
        {t('nft_detail.modal_step_5_button', { explorerName: storeNetworkInfo?.explorerName })}
      </a>
    </NfityButtonComponent>
  );

  return (
    <div className="processing">
      <Title className="title">{getContent().title}</Title>
      <p className="description">{getContent().description}</p>
      <Spin indicator={<LoadingIcon />} size="large" />
      {step === STEP.REDEEM_PROCESSING && renderViewOnScan()}
    </div>
  );
};

export default Processing;
