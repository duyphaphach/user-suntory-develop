import React, { FC } from 'react';
import Link from 'next/link';
import { Skeleton, Typography } from 'antd';

import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import ResponsiveImage from '@components//ResponsiveImage';
import { BreakPointMax } from 'styles';
import { DEFAULT_ROWS_CONDITION } from '@common//constant/themeSetting';
import { getLinkImgUrl } from 'utils';
import { useAppSelector } from '@common//customHook/store';
import { selectIsDarkmode } from '@components//Header/selector';
import categoryDefaultImg from 'public/svg/default.png';
import categoryDefaultImgDark from 'public/svg/default-dark.png';
import EllipsisText from '@components//EllipsisText';
import { selectStoreInfo } from 'redux/preference/selector';

const { Title, Paragraph } = Typography;

const BlogItem: FC<any> = ({ url, name, featuredImage: src, title, perRows, description }) => {
  const isDarkmode = useAppSelector(selectIsDarkmode);
  const store = useAppSelector(selectStoreInfo);

  const sizes = `(min-width: ${BreakPointMax.desktop_max}) ${
    100 / (perRows || DEFAULT_ROWS_CONDITION.perRows)
  }vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;

  const BlogItem = (
    <div className="blog__item">
      <ResponsiveImage
        placeholder={<Skeleton.Input active />}
        src={getLinkImgUrl(src, isDarkmode ? categoryDefaultImgDark : categoryDefaultImg)}
        alt={name}
        sizes={sizes}
      />
      <div className="blog__item-content">
        <Title title={title} ellipsis level={5}>
          <EllipsisText text={title} />
        </Title>
        <Paragraph ellipsis={{ rows: 3 }}>{description}</Paragraph>
      </div>
    </div>
  );

  if (!url) {
    return BlogItem;
  }

  return (
    <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.BLOG}/${url}`)}>
      <a>{BlogItem}</a>
    </Link>
  );
};

export default BlogItem;
