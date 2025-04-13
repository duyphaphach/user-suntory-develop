import { FC, useEffect, useState, useMemo } from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import cx from 'classnames';
import { useRouter } from 'next/router';
import { SwiperSlide } from 'swiper/react';

import NoData from '@components//NoData';
import { useAppSelector } from '@common//customHook/store';
import { selectPreviewMode } from 'redux/preview/selector';
import { useItemListData } from './useItemListData';
import { BLOG_STATUS, DEFAULT_ROWS_CONDITION, PRODUCT_DISPLAY_TYPE } from '@common//constant/themeSetting';
import { useItemDisplay, useSectionBgColor, useSettingHeader } from '@common//customHook/theme';
import Button from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import { StyledListItemCollection } from '@components//Base/ListItemCollection/index.styled';
import SliderDisplayWrapper from '@components//Base/SliderDisplayWrapper';
import { selectStoreDomain, selectStoreInfo } from 'redux/preference/selector';

import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import BlogItem from '../BlogItem';

const { Title } = Typography;

type CollectionProps = {
  sectionId: string;
  sectionConfig: any;
  layoutConfig: any;
};

const BlogCollection: FC<CollectionProps> = ({ sectionId, sectionConfig, layoutConfig }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const store = useAppSelector(selectStoreInfo);

  const [dataRender, setDataRender] = useState<any>([]);

  const previewMode = useAppSelector(selectPreviewMode);
  const host = useAppSelector(selectStoreDomain);

  const { itemList, getItem, setItemList } = useItemListData();
  const { displayType, rowsRenderCondition, setRowsRenderCondition, getParams } = useItemDisplay(sectionConfig);
  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);

  const getDefaultData = (condition: any) => {
    const { rows, perRows } = condition || DEFAULT_ROWS_CONDITION;

    return new Array(rows * perRows).fill({
      imageUrl: '',
      title: t('common.blog_title'),
      description: t('common.blog_description'),
    });
  };

  useEffect(() => {
    const { rule, condition } = sectionConfig || {};
    const paramsSearch = BLOG_STATUS[rule];

    if (condition && Object.keys(condition).length) {
      setRowsRenderCondition(condition);
    }

    const blogParamsSearch = getParams(
      {
        ...paramsSearch,
        host,
      },
      condition,
    );

    if (blogParamsSearch && Object.values(blogParamsSearch).length) {
      if (!previewMode) {
        if (!rule) {
          return;
        }
        getItem(blogParamsSearch);
      }
    }

    if (previewMode) {
      if (blogParamsSearch && Object.values(blogParamsSearch).length && rule) {
        getItem(blogParamsSearch);
      } else {
        setItemList(getDefaultData(condition));
      }
    }
  }, [previewMode, sectionConfig]);

  useEffect(() => {
    setDataRender(itemList);
  }, [itemList]);

  const browserAll = () => {
    router.push(handleDynamicUrl(store?.domain, `${WEB_URL.BLOG}`));
  };
  const bgColor = useSectionBgColor(sectionConfig?.styles);

  const BlogItems = useMemo(() => {
    const { perRows } = rowsRenderCondition || {};
    switch (displayType) {
      case PRODUCT_DISPLAY_TYPE.GRID: {
        return (
          <StyledListItemCollection perRows={perRows} columnGap={25} rowGap={33}>
            {dataRender.map((blog: any) => (
              <BlogItem key={blog._id} {...blog} perRows={perRows} />
            ))}
          </StyledListItemCollection>
        );
      }
      case PRODUCT_DISPLAY_TYPE.SLIDER: {
        return (
          <SliderDisplayWrapper condition={rowsRenderCondition} sectionId={sectionId}>
            {dataRender.map((category: any) => (
              <SwiperSlide key={category._id}>
                <BlogItem {...category} perRows={perRows} slideMode />
              </SwiperSlide>
            ))}
          </SliderDisplayWrapper>
        );
      }
    }
  }, [rowsRenderCondition, displayType, dataRender, sectionId]);

  return (
    <section
      id={sectionId}
      className={cx('collection_container', {
        'pb-0': displayType === PRODUCT_DISPLAY_TYPE.SLIDER,
      })}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="collection__header">
          <Title
            level={3}
            className={cx('title', {
              'align-center w-100': isAlignMiddle,
            })}
          >
            {title}
          </Title>
          {!isAlignMiddle && (
            <button className="browse-all__button" onClick={browserAll}>
              {t('common.browser_all')}
            </button>
          )}
        </div>
        {dataRender.length ? (
          <div className="container container-small">
            {BlogItems}
            {isAlignMiddle && (
              <Button
                className={cx('browse-all', {
                  grid: displayType === PRODUCT_DISPLAY_TYPE.GRID,
                })}
                handleOnClick={browserAll}
                data={defaultButton}
              >
                {t('common.browser_all')}
              </Button>
            )}
          </div>
        ) : (
          <NoData />
        )}
      </div>
    </section>
  );
};

export default BlogCollection;
