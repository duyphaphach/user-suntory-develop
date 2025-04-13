import { FC, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import Countdown from 'react-countdown';
import { Row } from 'antd';
import AirdropCustomCountDownItem from './AirDropCustomCountDownItem';
import { AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';

export interface AirdropCountDownProps {
  nftCard?: boolean;
  nftGameCard?: boolean;
  currentSellOrder?: any;
  className?: any;
  updateEventStatus?: any;
  countdownOverlayBgColor?: any;
}

const AirdropCountDown: FC<any> = ({
  nftCard,
  currentSellOrder,
  updateEventStatus,
  nftGameCard,
  countdownOverlayBgColor,
}: AirdropCountDownProps) => {
  const { t } = useTranslation('common');

  const coundownRef = useRef<any>(null);

  const { startDate, endDate, eventStatus } = currentSellOrder || {};

  const [countdownStep, setCountdownStep] = useState(eventStatus);

  const onComplete = () => {
    //turn Coming soon to Live
    if (countdownStep === AIRDROP_EVENT_STATUS.COMING_SOON) {
      setTimeout(() => {
        setCountdownStep(AIRDROP_EVENT_STATUS.LIVE);
      }, 1000);
    }

    setCountdownStep((step: number) => {
      switch (step) {
        case AIRDROP_EVENT_STATUS.LIVE: {
          updateEventStatus(AIRDROP_EVENT_STATUS.ENDED);
          return AIRDROP_EVENT_STATUS.ENDED;
        }
      }
    });
  };

  useEffect(() => {
    const currentTime = Date.now();
    if (currentTime > new Date(startDate).getTime()) {
      setCountdownStep(AIRDROP_EVENT_STATUS.LIVE);
    }
  }, [JSON.stringify(currentSellOrder || {})]);

  useEffect(() => {
    if (countdownStep === AIRDROP_EVENT_STATUS.LIVE) {
      coundownRef?.current?.start();
    }
  }, [countdownStep]);

  const deadline = (countdownStep === AIRDROP_EVENT_STATUS.COMING_SOON ? startDate : endDate) || new Date();
  const text = countdownStep === AIRDROP_EVENT_STATUS.COMING_SOON ? 'bid.startsIn' : 'bid.endsIn';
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
              <AirdropCustomCountDownItem data={days} text={t('common.days')} noValue={days === 0} />
              <AirdropCustomCountDownItem data={hours} text={t('common.hours')} noValue={days === 0 && hours === 0} />
              <AirdropCustomCountDownItem
                data={minutes}
                text={t('common.minutes')}
                noValue={days === 0 && hours === 0 && minutes === 0}
              />
              <AirdropCustomCountDownItem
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

export default AirdropCountDown;
