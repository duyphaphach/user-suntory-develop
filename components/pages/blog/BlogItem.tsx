import { useMemo } from 'react';
import Link from 'next/link';
import ResponsiveImage from '@components//ResponsiveImage';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { BreakPointMax } from 'styles';
import BlogCardInfo from './BlogCardInfo';
import BlogDefaultIcon from 'public/svg/blog_default.svg';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';

const BlogItem = ({ data }: { data: any }) => {
  const store = useAppSelector(selectStoreInfo);
  const sizes = useMemo(() => {
    return `(min-width: ${BreakPointMax.desktop_max}) 25vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;
  }, []);
  const { featuredImage: src, url } = data;

  return (
    <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.BLOG}/${url}`)}>
      <a className="list__item">
        <div className="blog-card-item">
          <ResponsiveImage
            className="blog-card__img"
            src={src || BlogDefaultIcon}
            alt=""
            imageUrlS={src}
            imageUrlM={src}
            imageUrlL={src}
            sizes={sizes}
            hasWrapper
          />
          <BlogCardInfo data={data} />
        </div>
      </a>
    </Link>
  );
};
export default BlogItem;
