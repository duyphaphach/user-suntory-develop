import { Row } from 'antd';
import BoxIcon from 'public/svg/box_icon';
import { useTranslation } from 'react-i18next';
import cx from 'classnames';
import { formatCommaNumber } from 'utils';

interface BoxEditionProps {
  className?: any;
  available?: any;
  showEditionOnly?: boolean;
}

const BoxEdition = ({ className, available, showEditionOnly }: BoxEditionProps) => {
  const { t } = useTranslation('common');
  return (
    <div className={cx('d-flex ali text-bold-14', className)}>
      <Row align="middle">
        {!showEditionOnly && <span className="mr-2">{t('box.title')}</span>}
        <BoxIcon className="box-detail__box-icon mr-1" /> x {formatCommaNumber(available)}&nbsp;
      </Row>
    </div>
  );
};

export default BoxEdition;
