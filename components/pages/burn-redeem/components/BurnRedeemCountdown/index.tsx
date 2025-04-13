import { FC, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import Countdown from 'react-countdown';
import { Row } from 'antd';
import BurnRedeemCustomCountDownItem from './BurnRedeemCustomCountDownItem';
import { BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';

export interface BurnRedeemCountdownProps {
  nftCard?: boolean;
  nftGameCard?: boolean;
  currentSellOrder?: any;
  className?: any;
  updateEventStatus?: any;
  countdownOverlayBgColor?: any;
}

const BurnRedeemCountdown: FC<any> = ({
  nftCard,
  currentSellOrder,
  updateEventStatus,
  nftGameCard,
  countdownOverlayBgColor,
}: BurnRedeemCountdownProps) => {
  const { t } = useTranslation('common');

  const coundownRef = useRef<any>(null);

  const { startDate, endDate, eventStatus } = currentSellOrder || {};

  const [countdownStep, setCountdownStep] = useState<any>(eventStatus);

  const deadline = (countdownStep === BURN_REDEEM_STATUS.COMING_SOON ? startDate : endDate) || new Date();
  const text = countdownStep === BURN_REDEEM_STATUS.COMING_SOON ? 'bid.startsIn' : 'bid.endsIn';

  const onComplete = () => {
    //turn Coming soon to Live
    if (countdownStep === BURN_REDEEM_STATUS.COMING_SOON) {
      setTimeout(() => {
        setCountdownStep(BURN_REDEEM_STATUS.LIVE);
      }, 1000);
    }
    setCountdownStep((step: number) => {
      if (step === BURN_REDEEM_STATUS.LIVE) {
        updateEventStatus(BURN_REDEEM_STATUS.ENDED);
        return BURN_REDEEM_STATUS.ENDED;
      }
    });
  };

  useEffect(() => {
    const currentTime = Date.now();
    if (currentTime > new Date(startDate).getTime()) {
      setCountdownStep(BURN_REDEEM_STATUS.LIVE);
    }
  }, [JSON.stringify(currentSellOrder || {})]);

  useEffect(() => {
    if (countdownStep === BURN_REDEEM_STATUS.LIVE) {
      coundownRef?.current?.start();
    }
  }, [countdownStep]);

  return (
    <>
      <div className="card-overlay" style={{ backgroundColor: countdownOverlayBgColor }} />
      <div className="countdown-card__content">
        {nftGameCard ? null : nftCard ? (
          <div className="countdown-card__text">
            <span>{t(text)}</span> 🔥
          </div>
        ) : (
          <div className="countdown__text">{t(text)}</div>
        )}
        <Countdown
          ref={coundownRef}
          date={deadline}
          intervalDelay={0}
          precision={3}
          onComplete={onComplete}
          renderer={({ days, hours, minutes, seconds }) => (
            <Row align="middle" className="mt-2" gutter={[8, 8]} wrap={false}>
              <BurnRedeemCustomCountDownItem data={days} text={t('common.days')} noValue={days === 0} />
              <BurnRedeemCustomCountDownItem
                data={hours}
                text={t('common.hours')}
                noValue={days === 0 && hours === 0}
              />
              <BurnRedeemCustomCountDownItem
                data={minutes}
                text={t('common.minutes')}
                noValue={days === 0 && hours === 0 && minutes === 0}
              />
              <BurnRedeemCustomCountDownItem
                data={seconds}
                text={t('common.seconds')}
                noValue={days === 0 && hours === 0 && minutes === 0 && seconds === 0}
              />
            </Row>
          )}
        />
      </div>
    </>
  );
};

export default BurnRedeemCountdown;
