import { FC, useEffect, useState } from 'react';
import { Typography } from 'antd';
import cx from 'classnames';
import { SwiperSlide } from 'swiper/react';
import { Swiper } from 'swiper/react';
import SwiperCore, { Navigation, A11y } from 'swiper';

import icon_next from 'public/svg/chevron_right.svg';
import icon_prev from 'public/svg/chevron_left.svg';

SwiperCore.use([Navigation, A11y]);

import NoData from '@components//NoData';
import { PRODUCT_DISPLAY_TYPE } from '@common//constant/themeSetting';
import { useItemDisplay, useSectionBgColor, useSettingHeader } from '@common//customHook/theme';
import { useAppSelector } from '@common//customHook/store';
import { selectPreviewMode } from 'redux/preview/selector';
import Anchor from '@components//Anchor';

const { Title } = Typography;

type LogoProps = {
  sectionId: string;
  browserAll?: any;
  status?: number;
  sectionConfig: any;
  layoutConfig: any;
};

const LogoSection: FC<LogoProps> = ({ sectionId, sectionConfig, layoutConfig }) => {
  const [dataRender, setDataRender] = useState<any>([]);

  const { displayType, rowsRenderCondition } = useItemDisplay(sectionConfig);
  const { title, isAlignMiddle } = useSettingHeader(layoutConfig);
  const bgColor = useSectionBgColor(sectionConfig?.styles);
  const previewMode = useAppSelector<boolean>(selectPreviewMode);

  useEffect(() => {
    const { images } = sectionConfig;
    if (previewMode) {
      setDataRender(images);
      return;
    }
    // Remove No Data Item In List.
    const listRender = (images || []).filter((item: any) => item.image);
    setDataRender(listRender);
  }, [sectionConfig.images, previewMode]);

  const getSlidesPerView = (maxItemInRows = 0) => {
    const { perRows } = rowsRenderCondition;

    if (perRows > maxItemInRows) return maxItemInRows;
    return perRows;
  };

  const renderLogoContent = (item: any, key: any) => {
    if (item.image) {
      return <img key={key} src={item.image} alt={item.altText || item.image || 'icon_logo'} />;
    }
    return (
      <div key={key} className="section__logo__default-item__wrap">
        <div className="section__logo__default-item">LOGO</div>
      </div>
    );
  };

  const renderLogo = (item: any, index: number) => {
    if (item.imageLink) {
      return (
        <Anchor key={index} link={item.imageLink}>
          {renderLogoContent(item, index)}
        </Anchor>
      );
    }
    return renderLogoContent(item, index);
  };

  const renderListItem = () => {
    switch (displayType) {
      case PRODUCT_DISPLAY_TYPE.GRID: {
        return (
          <div className="section__logo">{dataRender.map((item: any, index: number) => renderLogo(item, index))}</div>
        );
      }

      case PRODUCT_DISPLAY_TYPE.SLIDER: {
        return (
          <div className="home-page__slider">
            <Swiper
              spaceBetween={15}
              slidesPerView={getSlidesPerView()}
              breakpoints={{
                375: {
                  // width: 375,
                  slidesPerView: getSlidesPerView(1),
                },
                576: {
                  // width: 576,
                  slidesPerView: getSlidesPerView(2),
                },
                768: {
                  // width: 768,
                  slidesPerView: getSlidesPerView(3),
                },
                920: {
                  // width: 920,
                  slidesPerView: getSlidesPerView(4),
                },
                1200: {
                  // width: 1200,
                  slidesPerView: getSlidesPerView(5),
                },
              }}
              pagination={{ clickable: true }}
              scrollbar={{ draggable: true }}
              navigation={{
                nextEl: `#swiper-next-${sectionId}`,
                prevEl: `#swiper-prev-${sectionId}`,
              }}
              freeMode={true}
              className="slider-wrapper"
            >
              {dataRender.map((item: any, index: number) => (
                <SwiperSlide key={index}>{renderLogo(item, index)}</SwiperSlide>
              ))}
            </Swiper>
            <div className="swiper-button-prev" id={`swiper-prev-${sectionId}`}>
              <img src={icon_prev} />
            </div>
            <div className="swiper-button-next" id={`swiper-next-${sectionId}`}>
              <img src={icon_next} />
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section
      id={sectionId}
      className={cx('logo_container ', {
        'pb-0': displayType === PRODUCT_DISPLAY_TYPE.SLIDER,
      })}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="logo__header">
          <Title
            level={3}
            className={cx('title', {
              'align-center w-100': isAlignMiddle,
            })}
          >
            {title}
          </Title>
        </div>

        {dataRender?.length ? renderListItem() : <NoData />}
      </div>
    </section>
  );
};

export default LogoSection;
