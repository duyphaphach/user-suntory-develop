import { orderBy } from 'lodash';

import { getNftRankIcon, NFT_RANK_TYPE } from '@common//constant/box';
import EllipsisText from '@components//EllipsisText';
import Table from '@components//Table';
import { Col, Row, Image } from 'antd';
import { useTranslation } from 'react-i18next';

const renderSeriesContentColumns = (t: any) => [
  {
    title: t('common.item'),
    dataIndex: 'item',
    key: 'item',
    width: '25%',
    render: (name: string, item: any) => {
      const srcContent = item?.imageUrl;
      return (
        srcContent && (
          <Row gutter={10} wrap={false} className="series-content__nft">
            <Col>
              <Image className="series-content__nft__img" src={srcContent} alt="" />
            </Col>
            <Col className="center-flex-item">
              <EllipsisText className="series-content__nft__text" text={item.name || ''} />
            </Col>
          </Row>
        )
      );
    },
  },
  {
    title: t('box.rank'),
    dataIndex: 'rank',
    key: 'rank',
    width: '15%',
    render: (rank: number) => {
      const rankIcon = getNftRankIcon[rank as NFT_RANK_TYPE];
      return <img src={rankIcon} />;
    },
  },
  {
    title: t('nft_detail.quantity'),
    dataIndex: 'issueQuantity',
    key: 'issueQuantity',
    width: '15%',
  },
  {
    title: t('box.probability'),
    dataIndex: 'probability',
    key: 'probability',
    width: '10%',
    render: (item: string) => <div>{item}%</div>,
  },
];

const SeriesContentTable = ({ seriesContent }: { seriesContent: any[] }) => {
  const { t } = useTranslation('common');
  const seriesContentDataForTable = orderBy(seriesContent || [], 'rank', 'asc').map((item: any, index: number) => ({
    no: index,
    ...item,
  }));
  return (
    <Table
      className="series-content__table mt-1"
      dataSource={seriesContentDataForTable}
      rowKey="no"
      columns={renderSeriesContentColumns(t)}
      pagination={false}
      scroll={{ x: 'auto' }}
    />
  );
};

export default SeriesContentTable;
