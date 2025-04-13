import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import { Row } from 'antd';
import cx from 'classnames';
import { useTranslation } from 'next-i18next';
import { useEffect, useRef, useState } from 'react';
import Countdown from 'react-countdown';
import { getTotalHour } from 'utils';
import CountDownChild from './CountDownChild';

export interface CountDownProps {
  currentSellOrder?: any;
  className?: any;
  updateEventStatus?: any;
  countdownOverlayBgColor?: any;
  type?: 'common-card' | 'game-card';
  prefixText?: any;
  noFireEmoji?: boolean;
  showDay?: boolean;
  eventStatus?: typeof AUCTION_EVENT_STATUS;
}

const CountDown = ({
  currentSellOrder,
  className,
  updateEventStatus,
  countdownOverlayBgColor,
  type,
  prefixText,
  noFireEmoji = false,
  showDay = true,
  eventStatus = AUCTION_EVENT_STATUS,
}: CountDownProps) => {
  const { t } = useTranslation('common');

  const coundownRef = useRef<any>(null);

  const [countdownStep, setCountdownStep] = useState<any>(eventStatus.COMING_SOON);

  const { startDate, endDate, expiredDate } = currentSellOrder || {};

  const isNftCard = type === 'common-card';
  const isNftGameCard = type === 'game-card';
  const deadline = countdownStep === eventStatus.COMING_SOON ? startDate : endDate;
  const text = prefixText || (countdownStep === eventStatus.COMING_SOON ? 'bid.startsIn' : 'bid.endsIn');

  const onComplete = () => {
    /*console.log('onComplete', countdownStep);
    if (countdownStep === eventStatus.COMING_SOON) {
      setTimeout(() => {
        updateEventStatus(eventStatus.LIVE);
        setCountdownStep(eventStatus.LIVE);
      }, 1000);
    }
    setCountdownStep((step: number) => {
      switch (step) {
        case eventStatus.LIVE: {
          updateEventStatus(eventStatus.SELECTING);
          return eventStatus.SELECTING;
        }
        case eventStatus.SELECTING: {
          updateEventStatus(eventStatus.ENDED);
          return eventStatus.ENDED;
        }
      }
    });
 */

    const currentTime = Date.now();

    if (countdownStep === eventStatus.COMING_SOON) {
      setTimeout(() => {
        updateEventStatus(eventStatus.LIVE);
        setCountdownStep(eventStatus.LIVE);
      }, 1000);
    }

    if (currentTime >= new Date(endDate).getTime() && currentTime < new Date(expiredDate).getTime()) {
      updateEventStatus(eventStatus.SELECTING);
      setCountdownStep(eventStatus.SELECTING);
    }

    if (currentTime >= new Date(endDate).getTime() && !expiredDate) {
      updateEventStatus(eventStatus.ENDED);
      setCountdownStep(eventStatus.ENDED);
    }

    if (currentTime > new Date(expiredDate).getTime()) {
      updateEventStatus(eventStatus.ENDED);
      setCountdownStep(eventStatus.ENDED);
    }
  };

  useEffect(() => {
    const currentTime = Date.now();

    if (currentTime > new Date(endDate).getTime() && currentTime < new Date(expiredDate).getTime()) {
      setCountdownStep(eventStatus.SELECTING);
      return;
    }

    if (currentTime > new Date(startDate).getTime()) {
      setCountdownStep(eventStatus.LIVE);
    }
  }, [endDate, expiredDate, startDate]);

  useEffect(() => {
    if (countdownStep === eventStatus.LIVE) {
      coundownRef?.current?.start();
    }
  }, [countdownStep]);

  return (
    <>
      {!isNftCard && <div className="countdown__text">{t(text)}</div>}
      {isNftGameCard && countdownStep === eventStatus.SELECTING ? null : (
        <div
          className={cx(className, {
            countdown: !isNftCard,
            'countdown-card': isNftCard && countdownStep !== eventStatus.SELECTING,
          })}
        >
          <div className="card-overlay" style={{ backgroundColor: countdownOverlayBgColor }} />
          <Row className="countdown-card__content" wrap={false} align="middle">
            {countdownStep === eventStatus.SELECTING && !isNftCard && (
              <div className="countdown__end-text">
                💥&nbsp;<span>{t('bid.selectingWinner')}</span>
              </div>
            )}
            {countdownStep !== eventStatus.SELECTING && (
              <>
                {isNftCard && (
                  <div className="countdown-card__text">
                    <span>
                      {t(text)}&nbsp;{!noFireEmoji && <>🔥</>}
                    </span>
                  </div>
                )}
                {showDay ? (
                  <Countdown
                    ref={coundownRef}
                    date={deadline}
                    intervalDelay={0}
                    precision={3}
                    renderer={({ days, hours, minutes, seconds }) => (
                      <Row wrap={false} align="middle">
                        {!isNftCard ? (
                          <>
                            {days !== 0 && <CountDownChild data={`${days}d`} />}
                            <CountDownChild data={`${hours}h`} />
                            <CountDownChild data={`${minutes}m`} />
                            <CountDownChild data={`${seconds}s`} noColon />
                          </>
                        ) : (
                          <>
                            {days !== 0 && <CountDownChild data={days < 10 ? `0${days}d` : `${days}d`} />}
                            <CountDownChild data={hours < 10 ? `0${hours}` : hours} />
                            <CountDownChild data={minutes < 10 ? `0${minutes}` : minutes} />
                            <CountDownChild data={seconds < 10 ? `0${seconds}` : seconds} noColon />
                          </>
                        )}
                      </Row>
                    )}
                    onComplete={onComplete}
                  />
                ) : (
                  <Countdown
                    ref={coundownRef}
                    date={deadline}
                    intervalDelay={0}
                    precision={3}
                    renderer={({ days, hours, minutes, seconds }) => {
                      const totalHour = getTotalHour(days, hours);
                      return (
                        <Row wrap={false} align="middle">
                          {!isNftCard ? (
                            <>
                              <CountDownChild data={`${totalHour}h`} />
                              <CountDownChild data={`${minutes}m`} />
                              <CountDownChild data={`${seconds}s`} noColon />
                            </>
                          ) : (
                            <>
                              <CountDownChild data={totalHour < 10 ? `0${totalHour}` : totalHour} />
                              <CountDownChild data={minutes < 10 ? `0${minutes}` : minutes} />
                              <CountDownChild data={seconds < 10 ? `0${seconds}` : seconds} noColon />
                            </>
                          )}
                        </Row>
                      );
                    }}
                    onComplete={onComplete}
                  />
                )}
              </>
            )}
            {countdownStep === eventStatus.SELECTING && (
              <Countdown
                ref={coundownRef}
                date={expiredDate}
                intervalDelay={0}
                precision={3}
                renderer={() => <></>}
                onComplete={onComplete}
              />
            )}
          </Row>
        </div>
      )}
    </>
  );
};

export default CountDown;
