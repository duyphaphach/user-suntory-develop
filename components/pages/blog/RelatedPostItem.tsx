import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { Col, Row } from 'antd';
import Link from 'next/link';
import BlogCardInfo from './BlogCardInfo';
import BlogDefaultIcon from 'public/svg/blog_default.svg';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';

const RelatedPostItem = ({ data }: { data: any }) => {
  const store = useAppSelector(selectStoreInfo);
  return (
    <div className="related__item">
      <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.BLOG}/${data.url}`)}>
        <a>
          <Row gutter={{ xs: 16, md: 30 }} justify="space-between">
            <Col xs={8} md={7}>
              <img className="related__img" src={data.featuredImage || BlogDefaultIcon} />
            </Col>
            <Col xs={16} md={17}>
              <BlogCardInfo noDate data={data} />
            </Col>
          </Row>
        </a>
      </Link>
    </div>
  );
};
export default RelatedPostItem;
