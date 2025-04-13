import { Col, Row } from 'antd';

const CountDownChild = ({ data, noColon }: { data: any; noColon?: boolean }) => {
  return (
    <Row className="countdown__child" align="middle" wrap={false}>
      <Col className="countdown__child__value">{data}</Col>
      {!noColon && <Col className="countdown__child__colon">:</Col>}
    </Row>
  );
};
export default CountDownChild;
