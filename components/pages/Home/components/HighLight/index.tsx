import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { Typography, Row } from 'antd';
import { DISPLAY_LAYOUT, KEY_RENDER_COMPONENT } from '@common//constant';
import cx from 'classnames';
import { identity, pickBy } from 'lodash';

import HighlightImage from './components/HighlightImage';
import HighlightInfo from './components/HighlightInfo';
import ListItem from 'components/Base/ListItem';
import { useAppSelector } from '@common//customHook/store';
import { selectConfigHighlight, selectThemeType } from 'redux/config/selector';
import { selectPreviewMode } from 'redux/preview/selector';
import { StyledCol, StyledColMore } from './index.styled';
import { useHighlightData } from './useHighlightData';
import NoData from '@components//NoData';
import { useSectionBgColor, useSettingHeader } from '@common//customHook/theme';
import HighlightGame from '@components//Game/HighlightGame';
import { THEME_TYPE } from '@common//constant/themeSetting';
import HighlightDisplayStep from './components/HighlightStep';
import { handleScroll } from '@common//customHook/preview';

const { Title } = Typography;

export type HighlightData = {
  imageUrl?: string;
  name?: string;
  categories?: string[];
  numberOfCopies?: number;
  availableOfCopies?: number;
  offerMode?: boolean;
  description?: string;
  status?: boolean;
  price?: number;
  sellOrder?: any;
  isNodata?: boolean;
};

const HighLight: FC<any> = ({ sectionId, sectionConfig, layoutConfig }) => {
  const [mainItem, setMainItem] = useState<HighlightData | null>(null);
  const [subItem, setSubItem] = useState([]);
  const displayLayoutRef = useRef<any>();
  const { displayLayout } = sectionConfig || {};

  const highlightConfig = useAppSelector(selectConfigHighlight);
  const previewMode = useAppSelector<boolean>(selectPreviewMode);

  const { highlightItems, getHighlightFailed, getHighlightPreview, getHighlightItems } = useHighlightData(
    previewMode,
    displayLayout?.layout,
  );
  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const bgColor = useSectionBgColor(sectionConfig?.styles);

  useEffect(() => {
    const highlightOrder = pickBy(sectionConfig, identity);
    if (highlightOrder && Object.values(highlightOrder).length) {
      if (!previewMode) {
        getHighlightItems({ highlightOrder });
      }
    } else {
      getHighlightFailed();
    }

    if (previewMode) {
      if (highlightOrder && Object.values(highlightOrder).length) {
        getHighlightItems({ highlightOrder });
      } else {
        getHighlightPreview();
      }
    }
  }, [previewMode, sectionConfig]);

  useEffect(() => {
    //Temporary fix scroll to top when change display layout type
    if (displayLayoutRef.current) {
      handleScroll(sectionId);
    }
    displayLayoutRef.current = displayLayout;
  }, [displayLayout]);

  const fetchHighlightData = () => {
    const highlightOrder = pickBy(sectionConfig, identity);
    getHighlightItems({ highlightOrder });
  };

  useEffect(() => {
    if (highlightItems.length) {
      setMainItem(highlightItems[0]);
      if (highlightItems.length > 1) {
        if (displayLayout?.layout === DISPLAY_LAYOUT.STEP) {
          setSubItem(highlightItems.slice(1));
        } else setSubItem(highlightItems.slice(1, 3));
      } else {
        setSubItem([]);
      }
    } else {
      setMainItem(null);
      setSubItem([]);
    }
  }, [highlightItems, displayLayout]);

  const recursivelyRenderChild = (item: any): any => {
    const itemList = item.components ? Object.values(item.components) : [];
    //Recursion break point
    if (!itemList.length) return null;
    //Recursion break point
    return itemList.map((item: any, index: any) => {
      const childItemList = item.components ? Object.values(item.components) : [];
      if (childItemList.length) {
        switch (item.type) {
          case KEY_RENDER_COMPONENT.LIST:
            return (
              <StyledCol
                className={item.className}
                key={index}
                order={item.order}
                span={item.span}
                hasmoreitem={subItem.length}
              >
                {recursivelyRenderChild(item)}
              </StyledCol>
            );
        }
        return recursivelyRenderChild(item);
      } else {
        switch (item.type) {
          case KEY_RENDER_COMPONENT.HIGHLIGHT_IMAGE:
            return <HighlightImage key={index} data={mainItem} order={item.order} />;
          case KEY_RENDER_COMPONENT.HIGHLIGHT_INFO:
            return (
              <HighlightInfo
                key={index}
                data={mainItem}
                order={item.order}
                fetchHighlightData={fetchHighlightData}
                countdownOverlayBgColor={bgColor}
              />
            );
          case KEY_RENDER_COMPONENT.HIGHLIGHT_MORE:
            return subItem.length ? (
              <StyledColMore key={index} order={item.order} className="highlight__more" span={item.span}>
                {subItem.map((item: any, index: number) => (
                  <ListItem key={index} item={item} isHighlight noBackground />
                ))}
              </StyledColMore>
            ) : null;
        }
      }
    });
  };

  const highlightItemRender = useMemo(() => {
    //Recursively Render
    if (highlightConfig) {
      if (displayLayout?.layout === DISPLAY_LAYOUT.STEP) {
        return <HighlightDisplayStep itemList={highlightItems} />;
      } else return <Row gutter={[40, 32]}>{recursivelyRenderChild(highlightConfig)}</Row>;
    }
    return null;
  }, [highlightConfig, recursivelyRenderChild, highlightItems, displayLayout]);

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={cx('section__highlight', { 'section__highlight--default': !isGameTheme })}
      id={sectionId}
    >
      <section className="container">
        <Title
          level={3}
          className={cx('title', {
            'align-center': isAlignMiddle,
          })}
        >
          {title}
        </Title>
        {mainItem ? (
          <>
            {isGameTheme ? (
              <HighlightGame displayLayout={displayLayout?.layout} data={highlightItems} />
            ) : (
              highlightItemRender
            )}
          </>
        ) : (
          <NoData />
        )}
      </section>
    </div>
  );
};

export default HighLight;
