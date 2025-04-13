import { Col } from 'antd';
import cx from 'classnames';
import { getBoxCountdownItemVal } from 'utils/box';

const BoxCountDownItem = ({ data, text, noValue }: { data: any; noValue?: boolean; text?: string }) => {
  return (
    <Col className="box-countdown__item">
      <div
        className={cx('box-countdown__item__value', {
          'box-countdown__item__value--no-value': noValue,
        })}
      >
        {getBoxCountdownItemVal(data)}
      </div>
      <div className="box-countdown__item__text">{text}</div>
    </Col>
  );
};
export default BoxCountDownItem;
