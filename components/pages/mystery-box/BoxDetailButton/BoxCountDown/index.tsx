import { FC, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import Countdown from 'react-countdown';
import { Row } from 'antd';
import BoxCountDownItem from './BoxCountDownItem';
import cx from 'classnames';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';

export interface BoxCountDownProps {
  nftCard?: boolean;
  currentSellOrder?: any;
  className?: any;
  updateEventStatus?: any;
  nftGameCard?: boolean;
  countdownOverlayBgColor?: any;
  type?: 'card-listing' | 'card-search';
}

const BoxCountDown: FC<any> = ({
  nftCard,
  currentSellOrder,
  className,
  updateEventStatus,
  nftGameCard,
  countdownOverlayBgColor,
  type,
}: BoxCountDownProps) => {
  const { t } = useTranslation('common');
  const { startDate, endDate } = currentSellOrder || {};
  const [countdownStep, setCountdownStep] = useState<any>(AUCTION_EVENT_STATUS.COMING_SOON);
  const coundownRef = useRef<any>(null);
  const onComplete = () => {

    /*if (countdownStep === AUCTION_EVENT_STATUS.COMING_SOON && type === 'card-listing') {
      return updateEventStatus(AUCTION_EVENT_STATUS.LIVE);
    }
    if (countdownStep === AUCTION_EVENT_STATUS.COMING_SOON) {
      setTimeout(() => {
        updateEventStatus(AUCTION_EVENT_STATUS.LIVE);
        setCountdownStep(AUCTION_EVENT_STATUS.LIVE);
      }, 1000);
    }
    setCountdownStep((step: number) => {
      switch (step) {
        case AUCTION_EVENT_STATUS.LIVE: {
          updateEventStatus(AUCTION_EVENT_STATUS.ENDED);
          return AUCTION_EVENT_STATUS.ENDED;
        }
      }
    });
   */
   
	const currentTime = Date.now();
    if (currentTime < new Date(startDate).getTime()  && type === 'card-listing') {
      setCountdownStep(AUCTION_EVENT_STATUS.LIVE);
      return updateEventStatus(AUCTION_EVENT_STATUS.LIVE);
    }
    if (currentTime > new Date(startDate).getTime() && currentTime < new Date(endDate).getTime()) {
      setCountdownStep(AUCTION_EVENT_STATUS.LIVE);
      return updateEventStatus(AUCTION_EVENT_STATUS.LIVE);
    }

    if (currentTime >= new Date(endDate).getTime()) {
      setCountdownStep(AUCTION_EVENT_STATUS.ENDED);
      return updateEventStatus(AUCTION_EVENT_STATUS.ENDED);
    }	
  };
  useEffect(() => {
    const currentTime = Date.now();
    if (currentTime > new Date(startDate).getTime()) {
      setCountdownStep(AUCTION_EVENT_STATUS.LIVE);
    }
  }, [JSON.stringify(currentSellOrder || {})]);
  useEffect(() => {
    if (countdownStep === AUCTION_EVENT_STATUS.LIVE) {
      coundownRef?.current?.start();
    }
  }, [countdownStep]);
  const deadline = (countdownStep === AUCTION_EVENT_STATUS.COMING_SOON ? startDate : endDate) || new Date();
  const text = countdownStep === AUCTION_EVENT_STATUS.COMING_SOON ? 'bid.startsIn' : 'bid.endsIn';
  return (
    <>
      <div
        className={cx(className, {
          countdown: !nftCard,
          'countdown-card': nftCard && countdownStep !== AUCTION_EVENT_STATUS.SELECTING,
        })}
      >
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
            renderer={({ days, hours, minutes, seconds }) => (
              <Row align="middle" className="mt-2" gutter={[8, 8]} wrap={false}>
                <BoxCountDownItem data={days} text={t('common.days')} noValue={days === 0} />
                <BoxCountDownItem data={hours} text={t('common.hours')} noValue={days === 0 && hours === 0} />
                <BoxCountDownItem
                  data={minutes}
                  text={t('common.minutes')}
                  noValue={days === 0 && hours === 0 && minutes === 0}
                />
                <BoxCountDownItem
                  data={seconds}
                  text={t('common.seconds')}
                  noValue={days === 0 && hours === 0 && minutes === 0 && seconds === 0}
                />
              </Row>
            )}
            onComplete={onComplete}
          />
        </div>
      </div>
    </>
  );
};

export default BoxCountDown;
