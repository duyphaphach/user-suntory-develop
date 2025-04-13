import { Col, Collapse, Row } from 'antd';

import ArrowDown from 'public/svg/arrowDown';

const { Panel } = Collapse;

const FilterMetadataItem = ({ panelKey, label, children, totalValue }: any) => {
  const renderExpandIcon = (panelProps: any) => {
    const isActive = panelProps.isActive;
    if (!isActive) {
      return <ArrowDown />;
    }
    return <ArrowDown className="filter-metadata-item__header__icon__up" />;
  };
  return (
    <Collapse className="filter-metadata-item" expandIconPosition="right" expandIcon={renderExpandIcon}>
      <Panel
        header={
          <Row justify="space-between" align="middle" className="filter-metadata-item__header" wrap={false}>
            <Col className="filter-metadata-item__header__label">{label}</Col>
            <Col className="filter-metadata-item__header__total-value">{totalValue}</Col>
          </Row>
        }
        key={panelKey}
      >
        {children}
      </Panel>
    </Collapse>
  );
};
export default FilterMetadataItem;
