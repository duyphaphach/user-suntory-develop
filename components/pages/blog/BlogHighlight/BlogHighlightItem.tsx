import { Col, Row } from 'antd';
import BlogCardInfo from '../BlogCardInfo';
import Link from 'next/link';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import BlogDefaultImage from 'public/svg/blog_default.svg';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';

const BlogHighlightItem = ({ data }: { data: any }) => {
  const { featuredImage: src, url } = data;
  const store = useAppSelector(selectStoreInfo);
  return (
    <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.BLOG}/${url}`)}>
      <a>
        <Row gutter={[54, 24]} className="blog-card__highlight">
          <Col md={14} xs={24}>
            <img className="blog-card__highlight-img" src={src || BlogDefaultImage} />
          </Col>
          <Col md={10} xs={24}>
            <BlogCardInfo data={data} className="blog-card__highlight-info" />
          </Col>
        </Row>
      </a>
    </Link>
  );
};
export default BlogHighlightItem;
