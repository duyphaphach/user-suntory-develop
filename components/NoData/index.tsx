import { FC } from 'react';
import { Image, Row, Typography } from 'antd';
import Nodata from 'public/svg/no_data.svg';
import { useTranslation } from 'next-i18next';
import NoDataSvg from 'public/svg/no-data';

const { Paragraph } = Typography;

const NoData: FC<{ title?: string; type?: 'no-item' | 'no-data'; minHeight?: any }> = ({ title, type, minHeight }) => {
  const { t } = useTranslation('common');

  const renderNoData = () => (
    <div className="no-data">
      {type === 'no-item' ? <NoDataSvg /> : <Image src={Nodata} alt="No data" preview={false} />}
      <Paragraph>{title ? title : t('common.no_data')}</Paragraph>
    </div>
  );

  return (
    <>
      {minHeight ? (
        <Row className="w-100" justify="center" align="middle" style={{ minHeight: minHeight }}>
          {renderNoData()}
        </Row>
      ) : (
        renderNoData()
      )}
    </>
  );
};

export default NoData;
