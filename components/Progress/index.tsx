import { FC } from 'react';
import cx from 'classnames';

const getWidth = (percent?: number) => {
  return (percent || 0) < 100 ? percent : 100;
};

const Progress: FC<{
  percent?: number;
  className?: string;
  notShowPercentage?: boolean;
}> = ({ percent, className, notShowPercentage }) => {
  return (
    <div className={cx(className, 'onboard-progress')}>
      <div className="onboard-progress__percent" style={{ width: `${getWidth(percent)}%` }} />
      {!notShowPercentage && <span className="onboard-progress__text">{percent}%</span>}
    </div>
  );
};

export default Progress;
