import { Col, Row } from 'antd';
import { useAppSelector } from '@common//customHook/store';
import { selectListBlog } from 'redux/blog/selector';
import BlogItem from './BlogItem';
import { isEmpty } from 'lodash';
import NoData from '@components//NoData';

const ListBlog = () => {
  const listBlog = useAppSelector(selectListBlog);
  return (
    <Row gutter={[34, 29]} className="blog__list">
      {isEmpty(listBlog) ? (
        <NoData minHeight={'500px'} />
      ) : (
        listBlog.map((item: any, index: any) => (
          <Col lg={8} xs={24} md={12} key={index}>
            <BlogItem data={item} />
          </Col>
        ))
      )}
    </Row>
  );
};
export default ListBlog;
