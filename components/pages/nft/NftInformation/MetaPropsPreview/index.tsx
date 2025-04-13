import EllipsisText from '@components//EllipsisText';
import { Col, Row } from 'antd';
import { useTranslation } from 'react-i18next';

const MetaPropsPreview = ({ data }: { data: any }) => {
  const { t } = useTranslation();

  return (
    <>
      {data.length !== 0 && (
        <Row gutter={[20, 8]} className="meta-data__preview">
          {data.map((item: any, index: number) => (
            <Col key={index} xs={12} md={6}>
              <Row justify="center" className="meta-data__preview__item meta-data__preview--props">
                <Col span={24}>
                  <EllipsisText text={item?.trait_type} className="meta-data__preview__props__name" />
                </Col>
                <Col span={24}>
                  <EllipsisText text={item?.value} className="meta-data__preview__props__value" />
                </Col>
                {item?.percentage && (
                  <Col span={24}>
                    <EllipsisText
                      text={t('redeem.propertiesHaveThisTrait', { percent: item?.percentage })}
                      className="meta-data__preview__props__value"
                    />
                  </Col>
                )}
              </Row>
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};
export default MetaPropsPreview;
