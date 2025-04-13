import { FC, useEffect, useRef, useState, Fragment } from 'react';
import { Carousel, Typography } from 'antd';
import cx from 'classnames';

import Button from '@components//Base/Button';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { defaultButton } from '@common//constant/buttonConfig';
import { useSectionBgColor } from '@common//customHook/theme';
import {
  ANIMATION_CLASS,
  BANNER_DEFAULT_BUTTON,
  BANNER_DISPLAY_TYPE,
  DEFAULT_BANNER_OPACITY,
  DEFAULT_RATIO,
  RATIO,
} from '@common//constant/themeSetting';
import styled from 'styled-components';
import DefaultBanner from 'public/svg/default-banner.svg';
import Anchor from '@components//Anchor';
import { selectStoreInfo } from 'redux/preference/selector';
import { useAppSelector } from '@common//customHook/store';

const { Title, Paragraph } = Typography;

interface StyleImage {
  ratio: string;
  opacity: number;
}

const StyledImage = styled.div<StyleImage>`
  ${({ ratio }) => {
    return !!ratio && ratio !== DEFAULT_RATIO
      ? `position: relative;
      padding-top: ${RATIO[ratio]}%;
      max-height: none;

    img {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      max-height: none;
    }
    `
      : null;
  }}
  &::after {
    background: ${({ opacity }) =>
      `linear-gradient(0deg, rgba(0, 0, 0, ${opacity / 100}), rgba(0, 0, 0, ${opacity / 100}))`};
  }
`;

const Banner: FC<any> = ({ sectionId, sectionConfig }) => {
  const bannerRef = useRef<any>(null);

  const [dataBanner, setDataBanner] = useState<any>({});

  const { images, displayType, autoplay, opacity, ratio, animation, activeSlide } = dataBanner || {};
  const bannerConfig = sectionConfig;

  const getDefaultValue = (text: string, defaultValue: string) => {
    // If string equal '' => User has edit and set it to ''. Otherwise user hasn't set data for that field yet => set to defaultValue
    if (text === '' || (text && text.length)) {
      return text;
    } else return defaultValue;
  };

  useEffect(() => {
    const { images, displayType, ratio, autoplay, opacity, animation, activeSlide } = bannerConfig || {
      images: [],
      displayType: BANNER_DISPLAY_TYPE.FIXED,
      ratio: DEFAULT_RATIO,
      opacity: DEFAULT_BANNER_OPACITY,
      animation: '',
      activeSlide: 0,
    };

    setDataBanner({
      images,
      displayType: displayType || BANNER_DISPLAY_TYPE.FIXED,
      ratio: ratio || DEFAULT_RATIO,
      autoplay,
      opacity: opacity ?? DEFAULT_BANNER_OPACITY,
      animation,
      activeSlide,
    });
  }, [bannerConfig]);

  useEffect(() => {
    bannerRef?.current?.goTo(activeSlide);
  }, [activeSlide]);

  const renderExploreButton = (buttonText: string) => (
    <Button
      data={{
        ...defaultButton,
        color: 'var(--color_button_main_text)',
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 26,
      }}
    >
      {buttonText}
    </Button>
  );

  useEffect(() => {
    if (autoplay) {
      bannerRef?.current?.autoPlay();
    }
  }, [autoplay]);

  const bgColor = useSectionBgColor(sectionConfig?.styles);

  const store = useAppSelector(selectStoreInfo);
  const defaultLink = handleDynamicUrl(store?.domain, WEB_URL.DISCOVER);

  return ratio ? (
    <div style={{ backgroundColor: bgColor }}>
      <div
        className={cx({
          container: displayType === BANNER_DISPLAY_TYPE.FIXED,
        })}
      >
        <section
          id={sectionId}
          className={cx('section__banner', {
            'fixed-width': displayType === BANNER_DISPLAY_TYPE.FIXED,
            ratio: !!ratio && ratio !== DEFAULT_RATIO,
            'section__banner--has-slider': images?.length > 1,
          })}
        >
          <Carousel draggable swipeToSlide autoplay={false} ref={bannerRef} autoplaySpeed={5000}>
            {images?.map(
              ({ image, imageLink, buttonLink, buttonText, altText, subText, text: title }: any, index: number) => {
                const link = defaultLink;
                const text = getDefaultValue(buttonText?.trim(), BANNER_DEFAULT_BUTTON);
                const imgUrl = image || DefaultBanner;
                return (
                  <Fragment key={index}>
                    <StyledImage className="ant-image" key={index} opacity={opacity} ratio={ratio}>
                      {imageLink ? (
                        <Anchor href={imageLink} link={link} wrappedByLink>
                          <img style={{ cursor: 'pointer' }} src={imgUrl} alt={altText || 'banner-image'} />
                        </Anchor>
                      ) : (
                        <img src={imgUrl} alt={altText || 'banner-image'} />
                      )}
                    </StyledImage>

                    <div className={cx('banner', ANIMATION_CLASS[animation])}>
                      <Title level={3}>{title}</Title>
                      <Paragraph>{subText}</Paragraph>
                      {text &&
                        (link ? (
                          <Anchor link={link} wrappedByLink>
                            {renderExploreButton(text)}
                          </Anchor>
                        ) : (
                          renderExploreButton(text)
                        ))}
                    </div>
                  </Fragment>
                );
              },
            )}
          </Carousel>
        </section>
      </div>
    </div>
  ) : null;
};

export default Banner;
