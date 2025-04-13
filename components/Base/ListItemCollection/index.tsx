import { FC, useMemo } from 'react';
import { SwiperSlide } from 'swiper/react';

import { PRODUCT_DISPLAY_TYPE, THEME_TYPE } from '@common//constant/themeSetting';
import SliderDisplayWrapper from '../SliderDisplayWrapper';
import ListItem from '../ListItem';
import { StyleProps, StyledListItemCollection } from './index.styled';
import { useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';

interface ListItemCollectionProps {
  data: StyleProps;
  list: any;
  displayType?: string;
  rowsRenderCondition?: any;
  sectionId: string;
}

const ListItemComponent: FC<ListItemCollectionProps> = ({
  data,
  list = [],
  displayType,
  rowsRenderCondition,
  sectionId,
}) => {
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const RenderListItem = useMemo(() => {
    switch (displayType) {
      case PRODUCT_DISPLAY_TYPE.GRID: {
        return (
          <StyledListItemCollection
            rowGap={isGameTheme ? 24 : 14}
            columnGap={isGameTheme ? 44 : 16}
            perRows={data.perRows}
          >
            {list && list.length
              ? list.map((itemChild: any, indexChild: number) => (
                  <ListItem rowsRenderCondition={rowsRenderCondition} key={indexChild} item={itemChild} />
                ))
              : null}
          </StyledListItemCollection>
        );
      }

      case PRODUCT_DISPLAY_TYPE.SLIDER: {
        return (
          <SliderDisplayWrapper condition={rowsRenderCondition} sectionId={sectionId}>
            {list && list.length
              ? list.map((item: any, index: number) => (
                  <SwiperSlide key={index}>
                    <ListItem rowsRenderCondition={rowsRenderCondition} item={item} />
                  </SwiperSlide>
                ))
              : null}
          </SliderDisplayWrapper>
        );
      }
    }
  }, [displayType, list, rowsRenderCondition]);

  return <div>{RenderListItem}</div>;
};

export default ListItemComponent;
