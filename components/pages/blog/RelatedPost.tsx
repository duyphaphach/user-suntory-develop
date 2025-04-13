import { Row } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@common//customHook/store';
import { selectListBlog } from 'redux/blog/selector';
import RelatedPostItem from './RelatedPostItem';
import Navigation from './Navigation';

const RelatedPost = () => {
  const { t } = useTranslation('common');
  const listBlog = useAppSelector(selectListBlog);
  return (
    <div className="blog-related__wrap">
      <Row justify="space-between" align="middle" className="blog-related__head">
        <div className="blog-related__head-title">{t('blog.relatedPost')}</div>
        <Navigation />
      </Row>
      <div className="blog-related">
        {listBlog.map((item: any, index: any) => (
          <RelatedPostItem data={item} key={index} />
        ))}
      </div>
    </div>
  );
};
export default RelatedPost;
