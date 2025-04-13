import EllipsisText from '@components//EllipsisText';
import { Col, Row } from 'antd';
import { CircularProgressbarWithChildren } from 'react-circular-progressbar';
import { calcPercentage } from 'utils';
import NumberFormat from '@components//NumberFormat';
import BootsPreview from 'public/svg/boosts_preview';
const MetaBoostsPreview = ({ data }: { data: any }) => {
  return (
    <>
      {data.length !== 0 && (
        <Row gutter={[24, 8]} className="meta-data__preview">
          {data.map((item: any, index: number) => (
            <Col key={index} xs={6} md={3}>
              <div style={{ width: 80, height: 80, margin: '0 auto' }}>
                <CircularProgressbarWithChildren
                  className="meta-data__preview__boosts"
                  value={calcPercentage(item?.value, item?.max_value)}
                  strokeWidth={50}
                  styles={{
                    root: {},
                    path: {
                      stroke: 'var(--color_button_main_bg)',
                      strokeLinecap: 'butt',
                      transition: 'stroke-dashoffset 0.5s ease 0s',
                      transformOrigin: 'center center',
                      opacity: 0.2,
                    },
                    trail: {
                      stroke: 'var(--color_progress_bg)',
                      strokeLinecap: 'butt',
                      transformOrigin: 'center center',
                    },
                    background: {
                      fill: '#FFFFFF',
                    },
                  }}
                >
                  <div className="meta-data__preview__boosts__img">
                    <div className="img-wrapper">
                      <BootsPreview />
                    </div>
                  </div>
                </CircularProgressbarWithChildren>
              </div>
              <EllipsisText text={item?.trait_type} className="meta-data__preview__boosts__name" />
              <EllipsisText
                text={
                  <NumberFormat
                    displayType="text"
                    value={item?.value}
                    thousandSeparator
                    prefix="+"
                    suffix={!item?.max_value ? '%' : ''}
                  />
                }
                className="meta-data__preview__boosts__value"
              />
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};
export default MetaBoostsPreview;
