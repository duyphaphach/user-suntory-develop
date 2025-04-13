import { FC, useMemo } from 'react';
import { useAppSelector } from '@common//customHook/store';
import { useTranslation } from 'next-i18next';
import cx from 'classnames';
import { Typography } from 'antd';
import { SwiperSlide } from 'swiper/react';

import {
  useCheckboxCollectionSection,
  useItemDisplay,
  useSectionBgColor,
  useSettingHeader,
} from '@common//customHook/theme';
import { DEFAULT_ROWS_CONDITION, PRODUCT_DISPLAY_TYPE, THEME_TYPE } from '@common//constant/themeSetting';
import { useCollectionData } from './useCollectionData';
import { selectPreviewMode } from 'redux/preview/selector';
import { StyledListItemCollection } from '@components//Base/ListItemCollection/index.styled';
import SliderDisplayWrapper from '@components//Base/SliderDisplayWrapper';
import NFTCollectionItem from '../NFTCollectionItem';
import NoData from '@components//NoData';
import { COLLECTION_ITEM_TYPE } from '@common//constant';
import { selectThemeType } from 'redux/config/selector';

const { Title } = Typography;

type CollectionComponentType = { sectionId: string; sectionConfig: any; layoutConfig: any };

const NFTCollection: FC<CollectionComponentType> = ({ sectionId, sectionConfig, layoutConfig }) => {
  const { t } = useTranslation('common');

  const previewMode = useAppSelector(selectPreviewMode);

  const {
    getCollections: getItems,
    collectionDataList: itemDataList,
    setCollectionDataList: setItemDataList,
    draftCollection: draftList,
  } = useCollectionData();
  const { displayType, rowsRenderCondition, setRowsRenderCondition, getParams } = useItemDisplay(sectionConfig?.value);
  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);

  const getDefaultData = (condition: any) => {
    const { rows, perRows } = condition || DEFAULT_ROWS_CONDITION;
    return new Array(rows * perRows).fill(0).map(() => ({
      name: t('home.collection_default'),
      type: COLLECTION_ITEM_TYPE.ERC721,
    }));
  };

  const { itemRenderList } = useCheckboxCollectionSection(
    previewMode,
    sectionConfig,
    getDefaultData,
    { getItems, itemDataList, setItemDataList, draftList },
    { setRowsRenderCondition, getParams },
  );
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const RenderCollectionItems = useMemo(() => {
    const { perRows } = rowsRenderCondition || {};

    switch (displayType) {
      case PRODUCT_DISPLAY_TYPE.GRID: {
        return (
          <StyledListItemCollection perRows={perRows} columnGap={isGameTheme ? 44 : 24} rowGap={isGameTheme ? 24 : 14}>
            {itemRenderList.map((collection: any) => (
              <NFTCollectionItem key={collection._id} {...collection} perRows={perRows} />
            ))}
          </StyledListItemCollection>
        );
      }
      case PRODUCT_DISPLAY_TYPE.SLIDER: {
        return (
          <SliderDisplayWrapper condition={rowsRenderCondition} sectionId={sectionId}>
            {itemRenderList.map((collection: any) => (
              <SwiperSlide key={collection._id}>
                <NFTCollectionItem {...collection} perRows={perRows} />
              </SwiperSlide>
            ))}
          </SliderDisplayWrapper>
        );
      }
    }
  }, [displayType, rowsRenderCondition, itemRenderList, sectionId]);
  const bgColor = useSectionBgColor(sectionConfig?.value?.styles);

  return (
    <section
      className={cx(' collection_container', {
        'pb-0': displayType === PRODUCT_DISPLAY_TYPE.SLIDER,
      })}
      id={sectionId}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <Title
          level={3}
          className={cx('title', {
            'align-center w-100': isAlignMiddle,
          })}
        >
          {title}
        </Title>
        {itemRenderList.length ? RenderCollectionItems : <NoData />}
      </div>
    </section>
  );
};

export default NFTCollection;
