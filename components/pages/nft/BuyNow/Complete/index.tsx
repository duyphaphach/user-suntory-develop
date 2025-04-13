import { Spin, Typography } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import { formatCommaNumber } from 'utils';
import LoadingIcon from '@components//LoadingIcon';

const CompleteModal: FC<any> = ({ value, nftImage, currencyName }) => {
  const { t } = useTranslation('common');

  return (
    <div className="complete">
      <Typography className="complete__title">{t('nft_detail.modal_step_4_title')}</Typography>
      <Typography className="complete__description">
        {t('nft_detail.modal_step_4_description', { value: formatCommaNumber(value), currencyName })}
      </Typography>
      <div className="complete__block">
        <img className="complete__image" src={nftImage} />
        <div className="dot dot--1" />
        <div className="dot dot--2" />
      </div>
      <Spin indicator={<LoadingIcon />} />
    </div>
  );
};

export default CompleteModal;
