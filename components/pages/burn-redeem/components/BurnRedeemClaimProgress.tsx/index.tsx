import Progress from '@components//Progress';
import { useTranslation } from 'react-i18next';
import { calcPercentage } from 'utils';

const BurnRedeemClaimProgress = ({
  totalQuantity,
  claimedNumber,
}: {
  claimedNumber: number;
  totalQuantity: number;
}) => {
  const { t } = useTranslation();

  const percentage = calcPercentage(claimedNumber, totalQuantity);

  return (
    <div className="claim-progess-airdrop">
      <div className="claim-progess-airdrop__label d-flex">
        <div>{t('redeem.totalRedeemed')}</div>
        <div>{`${percentage}% (${claimedNumber}/${totalQuantity})`}</div>
      </div>
      <Progress percent={percentage} notShowPercentage className="meta-data__preview__progress" />
    </div>
  );
};

export default BurnRedeemClaimProgress;
