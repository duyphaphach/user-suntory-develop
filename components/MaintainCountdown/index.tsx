import { FC, useEffect } from 'react';
import { useTranslation } from 'next-i18next';

import { useInterval } from '@common//customHook';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectMaintainMode } from 'redux/maintain/selector';
import { decreaseRemainTime } from 'redux/maintain/slice';
import Warning from 'public/svg/maintain_warning.svg';

const MaintainCountdown: FC<any> = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation('common');
  const { remainTime, mainTainCoundownStart } = useAppSelector(selectMaintainMode);

  const setRemainCountdown = () => {
    dispatch(decreaseRemainTime());
  };

  const interval = useInterval(setRemainCountdown, 1000);

  useEffect(() => {
    if (!!mainTainCoundownStart) {
      interval.start();
    } else {
      interval.stop();
    }
    return () => {
      interval.stop();
    };
  }, [mainTainCoundownStart]);

  return mainTainCoundownStart && remainTime ? (
    <div className="maintain__warning">
      <img src={Warning} alt="Warning" />
      <span>
        {t('maintainance.notify', {
          second: remainTime,
        })}
      </span>
    </div>
  ) : null;
};

export default MaintainCountdown;
