import { Carousel } from 'antd';
import { isEmpty } from 'lodash';
import { useAppSelector } from '@common//customHook/store';
import { selectBlogHighlight } from 'redux/blog/selector';
import BlogHighlightItem from './BlogHighlightItem';

const BlogHighlight = () => {
  const listHighlight = useAppSelector(selectBlogHighlight);
  return (
    <>
      {!isEmpty(listHighlight) && (
        <Carousel autoplay autoplaySpeed={8000}>
          {listHighlight.map((item: any, index: any) => (
            <div key={index}>
              <BlogHighlightItem data={item} />
            </div>
          ))}
        </Carousel>
      )}
    </>
  );
};
export default BlogHighlight;
