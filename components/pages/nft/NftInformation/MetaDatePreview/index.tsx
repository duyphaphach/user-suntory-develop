import { DATE_FORMAT_ATTRIBUTES } from '@common//constant';
import EllipsisText from '@components//EllipsisText';
import { Col, Row } from 'antd';
import { getMsFromTimeStamp } from 'utils';
import moment from 'moment';

const MetaDatePreview = ({ data }: { data: any }) => {
  return (
    <>
      {data.length !== 0 && (
        <Row gutter={[20, 8]} className="meta-data__preview">
          {data.map((item: any, index: number) => (
            <Col key={index} xs={12} md={6}>
              <Row justify="center" className="meta-data__preview__item">
                <Col span={24}>
                  <EllipsisText text={item?.trait_type} className="meta-data__preview__date__name" />
                </Col>
                <Col span={24}>
                  <EllipsisText
                    text={moment(getMsFromTimeStamp(item?.value)).format(DATE_FORMAT_ATTRIBUTES)}
                    className="meta-data__preview__date__value"
                  />
                </Col>
              </Row>
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};
export default MetaDatePreview;
