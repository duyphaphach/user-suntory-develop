import React from 'react';
import { BREAKPOINT_LG } from '@common//constant';
import { useSectionBgColor } from '@common//customHook/theme';
import classnames from 'classnames';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import { useWindowSize } from 'utils';
import { Content } from './ImgContent';
import { ANIMATION_CLASS } from '@common//constant/themeSetting';
import NoData from '@components//NoData';
import DefaultBanner from 'public/svg/default.png';
import DefaultBanner1 from 'public/images/default_img_1.png';
import DefaultBanner2 from 'public/images/default_img_2.png';
import DefaultBanner3 from 'public/images/default_img_3.png';
import Anchor from '@components//Anchor';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
import { handleDynamicUrl, WEB_URL } from '@common//constant/url';

const layout = {
  default: 'default',
  grid: 'grid',
  mix: 'mix',
  box: 'box',
};

type CollectionProps = {
  sectionId?: string;
  sectionConfig?: any;
  layoutConfig?: any;
  breakpointLg?: any;
};

const listDefaultImg: any = { 1: DefaultBanner1, 2: DefaultBanner2, 3: DefaultBanner3 };

const DEFAULT_PER_ROWS = 3;
const MAX_ITEM_TAB_MIX_IMG_WITH_TEXT = 3;

const Image: React.FC<{ item: any; opacity: number }> = ({ item }) => {
  const link = item?.imageLink;
  return (
    <Anchor link={link} wrappedByLink={link ? true : false}>
      <img src={item?.image || DefaultBanner} alt={item?.altText} />
    </Anchor>
  );
};

const ImageWithText: React.FC<CollectionProps> = ({ sectionId, sectionConfig, breakpointLg }) => {
  const [width] = useWindowSize();
  const isMobile = breakpointLg ? width < breakpointLg : width < BREAKPOINT_LG;
  const { fullWidth, images, layoutType, styles, perRows, opacity, animation, position } = sectionConfig || {};
  const bgColor = useSectionBgColor(styles);

  const store = useAppSelector(selectStoreInfo);
  return (
    <section id={sectionId} className="image-with-text text-center" style={{ backgroundColor: bgColor }}>
      <div>
        <div className={classnames(!fullWidth ? 'container' : '')}>
          {images?.length > 0 ? (
            <div className="image-with-text__desc">
              {isMobile ? (
                <div className="mobile">
                  {!_isEmpty(images) &&
                    _map(images, (item, index) => {
                      const defaultLink = handleDynamicUrl(store?.domain, item?.buttonLink);

                      return (
                        <div key={index} className="wrapper-mobile mb-20">
                          <Image item={item} opacity={opacity} />
                          <div className={classnames('content', { 'align-center': position === 'center' })}>
                            <div className="content-wrapper">
                              {item?.titleNote && <div className="title-note-mobile">{item?.titleNote}</div>}

                              <h3 className={classnames('title', { 'align-center': position === 'center' })}>
                                {item?.text}
                              </h3>
                              <p className="subText">{item?.subText}</p>
                              {item?.buttonText && (
                                <Anchor link={defaultLink} className="button-link">
                                  {item?.buttonText}
                                </Anchor>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <div className={classnames(layoutType || layout.default)}>
                  {!_isEmpty(images) &&
                    _map(images, (item: any, index: number) => {
                      if (layoutType === layout.grid) {
                        const i = (index % 3) + 1;
                        return (
                          <div
                            key={index}
                            className={classnames('wrapper-grid', `per-row-${perRows || DEFAULT_PER_ROWS}`)}
                          >
                            <div className="image">
                              <Anchor link={item?.imageLink} wrappedByLink>
                                <img src={item?.image || listDefaultImg[i]} alt={item?.altText} />
                              </Anchor>
                            </div>
                            <Content
                              classNames={classnames(ANIMATION_CLASS[animation])}
                              item={item}
                              position={position}
                            />
                          </div>
                        );
                      }
                      if (layoutType === layout.mix) {
                        if (index < MAX_ITEM_TAB_MIX_IMG_WITH_TEXT)
                          return (
                            <div key={index} className="wrapper">
                              <div className="image">
                                <Image item={item} opacity={opacity} />
                              </div>
                              <Content
                                classNames={classnames(ANIMATION_CLASS[animation])}
                                item={item}
                                position={position}
                              />
                            </div>
                          );
                        return null;
                      }
                      return (
                        <div
                          key={index}
                          className={classnames('wrapper', item?.imagePosition && `image-${item?.imagePosition}`)}
                        >
                          <div className="image">
                            <Image item={item} opacity={opacity} />
                          </div>
                          <Content item={item} position={position} />
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          ) : (
            <NoData />
          )}
        </div>
      </div>
    </section>
  );
};

export default ImageWithText;
