import { DECIMAL_SCALE_NUMBER } from '@common//constant';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import NumberFormat from '@components//NumberFormat';
import { Col, Row } from 'antd';
import BigNumber from 'bignumber.js';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { selectCollectionSummary } from 'redux/collection/selector';
import { getCollectionSummaryStart } from 'redux/collection/slice';

const summaryCol = [
  {
    name: 'common.items',
    key: 'totalItems',
  },
  {
    name: 'common.owners',
    key: 'totalOwners',
  },
  {
    name: 'common.floorPrice',
    key: 'floorPrice',
    prefix: true,
  },
  {
    name: 'common.volumeTraded',
    key: 'totalVolume',
    prefix: true,
  },
];
type SummaryItem = {
  name: string;
  prefix?: boolean;
  key: string;
};

const CollectionSummary = ({ data }: { data: any }) => {
  const { t } = useTranslation('common');
  const { storeId, _id: collectionId } = data || {};
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getCollectionSummaryStart({ storeId, collectionId }));
  }, [collectionId]);
  const summaryData = useAppSelector(selectCollectionSummary);
  return (
    <Row className="collection__summary" justify="space-between">
      {summaryCol.map((item: SummaryItem, index: any) => {
        const number = new BigNumber(summaryData[item.key] || 0);
        return (
          <Col key={index} className="collection__summary-item">
            <div className="collection__summary-item__name">{t(item.name)}</div>
            <NumberFormat
              className="collection__summary-item__value"
              thousandSeparator
              displayType="text"
              value={number?.toString()}
              prefix={item.prefix ? '$' : ''}
              decimalScale={DECIMAL_SCALE_NUMBER}
              isNumericString
            />
          </Col>
        );
      })}
    </Row>
  );
};
export default CollectionSummary;
