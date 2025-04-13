import { Col } from 'antd';
import cx from 'classnames';
import { getCountdownItemVal } from 'utils';

const AirdropCustomCountDownItem = ({ data, text, noValue }: { data: any; noValue?: boolean; text?: string }) => {
  return (
    <Col className="airdrop-countdown__item">
      <div
        className={cx('airdrop-countdown__item__value', {
          'airdrop-countdown__item__value--no-value': noValue,
        })}
      >
        {getCountdownItemVal(data)}
      </div>
      <div className="airdrop-countdown__item__text">{text}</div>
    </Col>
  );
};
export default AirdropCustomCountDownItem;
