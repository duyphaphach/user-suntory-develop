import { FC, useMemo } from 'react';
import { Image, Skeleton, Typography } from 'antd';
import { useRouter } from 'next/router';

import categoryDefaultImg from 'public/svg/default.png';
import categoryDefaultImgDark from 'public/svg/default-dark.png';
import { getLinkImgUrl } from 'utils';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { getCategoryId } from 'redux/discover/slice';
import ResponsiveImage from '@components//ResponsiveImage';
import { BreakPointMax } from 'styles';
import { DEFAULT_ROWS_CONDITION } from '@common//constant/themeSetting';
import { selectIsDarkmode } from '@components//Header/selector';
import cx from 'classnames';
import { selectStoreInfo } from 'redux/preference/selector';
const { Paragraph } = Typography;

const CategoryItem: FC<any> = ({
  _id,
  name,
  imageUrl,
  imageUrlL,
  imageUrlM,
  imageUrlS,
  iconUrl,
  perRows,
  isHideImage,
}) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const store = useAppSelector(selectStoreInfo);

  const isDarkmode = useAppSelector(selectIsDarkmode);

  const sizes = useMemo(() => {
    return `(min-width: ${BreakPointMax.desktop_max}) ${
      100 / (perRows || DEFAULT_ROWS_CONDITION.perRows)
    }vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;
  }, [perRows]);

  const searchForCategory = (id: string) => () => {
    if (id) {
      router.push(handleDynamicUrl(store?.domain, `${WEB_URL.DISCOVER}`));
      dispatch(getCategoryId(id));
    }
  };

  return (
    <div className={cx('categories__item', { 'categories__item--active': !!_id })} onClick={searchForCategory(_id)}>
      {isHideImage ? null : (
        <ResponsiveImage
          placeholder={<Skeleton.Input active />}
          src={getLinkImgUrl(imageUrl, isDarkmode ? categoryDefaultImgDark : categoryDefaultImg)}
          alt={name}
          sizes={sizes}
          imageUrlL={imageUrlL}
          imageUrlM={imageUrlM}
          imageUrlS={imageUrlS}
        />
      )}

      <div className="categories__item__name">
        {iconUrl && <Image width={17} height={17} src={getLinkImgUrl(iconUrl)} preview={false} alt={name} />}
        <Paragraph>{name}</Paragraph>
      </div>
    </div>
  );
};

export default CategoryItem;
