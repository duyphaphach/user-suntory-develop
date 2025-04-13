import { FC } from 'react';
import SwiperCore, { Navigation, A11y } from 'swiper';
import { Swiper } from 'swiper/react';

import icon_next from 'public/svg/chevron_right.svg';
import icon_prev from 'public/svg/chevron_left.svg';

SwiperCore.use([Navigation, A11y]);

type SliderDisplayWrapperProps = {
  condition?: any;
  sectionId: string;
};
const SliderDisplayWrapper: FC<SliderDisplayWrapperProps> = ({ children, condition, sectionId }) => {
  const { perRows } = condition;

  const breakpoint = {
    0: {
      slidesPerView: 1,
      slidesPerGroup: 1,
    },
    576: {
      slidesPerView: 2,
      slidesPerGroup: 2,
    },
    992: {
      slidesPerView: perRows,
      slidesPerGroup: perRows,
    },
  };

  return (
    <div className="home-page__slider">
      <Swiper
        spaceBetween={20}
        slidesPerView={perRows}
        breakpoints={breakpoint}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        navigation={{
          nextEl: `#swiper-next-${sectionId}`,
          prevEl: `#swiper-prev-${sectionId}`,
        }}
        freeMode={true}
        className="slider-wrapper"
      >
        {children}
      </Swiper>
      <div className="swiper-button-prev" id={`swiper-prev-${sectionId}`}>
        <img src={icon_prev} />
      </div>
      <div className="swiper-button-next" id={`swiper-next-${sectionId}`}>
        <img src={icon_next} />
      </div>
    </div>
  );
};

export default SliderDisplayWrapper;
