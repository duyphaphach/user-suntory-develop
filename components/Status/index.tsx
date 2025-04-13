import { FC, useMemo } from 'react';
import cx from 'classnames';
import { offerType, getOfferType } from '@common//constant';
import { useTranslation } from 'next-i18next';

type StatusType = 'offer';
type StatusProp = {
  type: StatusType;
  status: any;
  isEllipsis?: boolean;
};

const Status: FC<StatusProp> = ({ type, status, isEllipsis = true }) => {
  const { t } = useTranslation('common');

  const getNftItemTypeStyle = useMemo(
    () => ({
      [1]: 'green',
      [2]: 'gray',
      [3]: 'red',
      [4]: 'blue',
      [5]: 'yellow',
      [6]: 'yellow',
      [0]: 'yellow',
    }),
    [],
  );

  const getType = (): any => {
    let style, text;
    switch (type) {
      case 'offer': {
        style = getNftItemTypeStyle[status as offerType];
        text = getOfferType(t)[status as offerType];
        break;
      }
    }

    return {
      style,
      text,
    };
  };

  return (
    <div
      className={cx('store__status', getType().style, {
        'text-ellipsis': isEllipsis,
      })}
    >
      {getType().text}
    </div>
  );
};

export default Status;
