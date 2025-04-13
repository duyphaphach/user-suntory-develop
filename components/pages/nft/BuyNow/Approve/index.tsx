import { Image, Spin, Typography } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import { COIN } from '@common//constant';
import LoadingIcon from '@components//LoadingIcon';

const ApproveModal: FC<{ currencyKey: string }> = ({ currencyKey }) => {
  const { t } = useTranslation('common');

  const currencyName = (COIN as any)[currencyKey]?.name;
  const iconCoin = (COIN as any)[currencyKey]?.icon;

  return (
    <div className="approve">
      <Typography className="approve__title">{t('nft_detail.modal_step_3_title', { currencyName })}</Typography>
      <Typography className="approve__description">
        {t('nft_detail.modal_step_3_description', { currencyName })}
      </Typography>
      <Image className="approve__image" preview={false} src={iconCoin} />
      <Spin indicator={<LoadingIcon />} />
    </div>
  );
};

export default ApproveModal;
