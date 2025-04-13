import EllipsisText from '@components//EllipsisText';
import NumberFormat from '@components//NumberFormat';
import Progress from '@components//Progress';
import { Col, Row } from 'antd';
import { useTranslation } from 'react-i18next';
import { calcPercentage } from 'utils';

const MetaLevelsPreview = ({ data, progressBar }: { data: any; progressBar?: boolean }) => {
  const { t } = useTranslation('common');
  return (
    <>
      {data.length !== 0 && (
        <Row gutter={[20, 8]} className="meta-data__preview">
          {data.map((item: any, index: number) => (
            <Col key={index} xs={24} md={12}>
              <div className="meta-data__preview__item">
                <Row justify="space-between" gutter={4}>
                  <Col span={16}>
                    <EllipsisText className="meta-data__preview__stats__name" text={item?.trait_type} />
                  </Col>
                  <Col span={8}>
                    <EllipsisText
                      className="meta-data__preview__stats__value"
                      text={
                        <>
                          <NumberFormat thousandSeparator value={item?.value} displayType="text" />
                          &nbsp;
                          {t('common.of')}
                          &nbsp;
                          <NumberFormat thousandSeparator value={item?.max_value || item?.value} displayType="text" />
                        </>
                      }
                    />
                  </Col>
                </Row>
                {progressBar && (
                  <Progress
                    percent={calcPercentage(item?.value, item?.max_value)}
                    notShowPercentage
                    className="meta-data__preview__progress"
                  />
                )}
              </div>
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};
export default MetaLevelsPreview;
