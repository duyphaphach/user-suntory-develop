import { Spin, Typography } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import { formatCommaNumber } from 'utils';
import LoadingIcon from '@components//LoadingIcon';

const BidSigning: FC<any> = ({ amount, currency }) => {
  const { t } = useTranslation('common');

  return (
    <div className="finish">
      <Typography className="finish__title finish__title--lg">{t('bid.bidConfirmation')}</Typography>
      <div
        className="finish__description bid__signing-des"
        dangerouslySetInnerHTML={{ __html: t('bid.bidSignDes', { amount: formatCommaNumber(amount), currency }) }}
      />
      <Spin indicator={<LoadingIcon />} style={{ marginBottom: '32px' }} />
    </div>
  );
};

export default BidSigning;
