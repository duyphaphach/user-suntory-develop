import { FC, useMemo } from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import { SwiperSlide } from 'swiper/react';
import cx from 'classnames';

import NoData from '@components//NoData';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { getCategoryId } from 'redux/discover/slice';
import { selectPreviewMode } from 'redux/preview/selector';
import { useCategoryData } from './useCategoryData';
import { DEFAULT_ROWS_CONDITION, PRODUCT_DISPLAY_TYPE } from '@common//constant/themeSetting';
import {
  useCheckboxCollectionSection,
  useItemDisplay,
  useSectionBgColor,
  useSettingHeader,
} from '@common//customHook/theme';
import { StyledListItemCollection } from '@components//Base/ListItemCollection/index.styled';
import CategoryItem from '../CategoryItem';
import SliderDisplayWrapper from '@components//Base/SliderDisplayWrapper';
import Button from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';

const { Title } = Typography;

type CategoryComponentType = { browserAll: any; sectionId: string; sectionConfig: any; layoutConfig: any };

const Category: FC<CategoryComponentType> = ({ browserAll, sectionId, sectionConfig, layoutConfig }) => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();

  const previewMode = useAppSelector(selectPreviewMode);
  const bgColor = useSectionBgColor(sectionConfig?.value?.styles);
  const {
    getCategories: getItems,
    categoryDataList: itemDataList,
    setCategoryDataList: setItemDataList,
    draftCategory: draftList,
  } = useCategoryData();
  const { displayType, rowsRenderCondition, setRowsRenderCondition, getParams, isHideImage } = useItemDisplay(
    sectionConfig?.value,
  );

  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);

  const getDefaultData = (condition: any) => {
    const { rows, perRows } = condition || DEFAULT_ROWS_CONDITION;

    return new Array(rows * perRows).fill(0).map((_, index) => ({
      name: t('home.category_default', {
        number: index + 1,
      }),
    }));
  };

  const { itemRenderList } = useCheckboxCollectionSection(
    previewMode,
    sectionConfig,
    getDefaultData,
    { getItems, itemDataList, setItemDataList, draftList },
    { setRowsRenderCondition, getParams },
  );

  const onClickBrowseAll = () => {
    browserAll('0')();
    dispatch(getCategoryId(''));
  };

  const CategoryItems = useMemo(() => {
    const { perRows } = rowsRenderCondition || {};
    switch (displayType) {
      case PRODUCT_DISPLAY_TYPE.GRID: {
        return (
          <StyledListItemCollection perRows={perRows} columnGap={32} rowGap={32}>
            {itemRenderList.map((category: any) => (
              <CategoryItem key={category._id} {...category} perRows={perRows} isHideImage={isHideImage} />
            ))}
          </StyledListItemCollection>
        );
      }
      case PRODUCT_DISPLAY_TYPE.SLIDER: {
        return (
          <SliderDisplayWrapper condition={rowsRenderCondition} sectionId={sectionId}>
            {itemRenderList.map((category: any) => (
              <SwiperSlide key={category._id}>
                <CategoryItem {...category} perRows={perRows} slideMode isHideImage={isHideImage} />
              </SwiperSlide>
            ))}
          </SliderDisplayWrapper>
        );
      }
    }
  }, [displayType, rowsRenderCondition, itemRenderList, sectionId, isHideImage]);

  return (
    <section
      className={cx('section__category', {
        'pb-0': displayType === PRODUCT_DISPLAY_TYPE.SLIDER,
        'hide-image': isHideImage,
      })}
      id={sectionId}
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
            <button className="browse-all__button" onClick={onClickBrowseAll}>
              {t('common.browser_all')}
            </button>
          )}
        </div>
        {itemRenderList.length ? (
          <div className="categories">
            {CategoryItems}
            {isAlignMiddle && (
              <Button
                className={cx('browse-all', {
                  grid: displayType === PRODUCT_DISPLAY_TYPE.GRID,
                })}
                handleOnClick={onClickBrowseAll}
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

export default Category;
