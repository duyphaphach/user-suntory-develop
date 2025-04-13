import { FC } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, A11y } from 'swiper';
import NextIcon from 'public/svg/next_icon';
import PrevIcon from 'public/svg/prev_icon';
import RenderListItem from '@components//ListItem/RenderListItem';
import { useTranslation } from 'react-i18next';

SwiperCore.use([Navigation, A11y]);

type RecomendNftSlideProps = {
  list: any;
};

const RecomendNftSlide: FC<RecomendNftSlideProps> = ({ list }) => {
  const { t } = useTranslation('common');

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
      slidesPerView: 3,
      slidesPerGroup: 3,
    },
    1152: {
      slidesPerView: 4,
      slidesPerGroup: 4,
    },
  };
  return (
    <>
      <div className="recomend-nft-swiper container">
        <div className="recomend-nft-swiper__label label-type-1 fw-600">{t('nft_detail.recommendTitle')}</div>
        <div className="swiper-button-prev">
          <PrevIcon />
        </div>
        <Swiper
          spaceBetween={50}
          slidesPerView={4}
          breakpoints={breakpoint}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
        >
          {list?.map((item: any, index: any) => {
            return (
              <SwiperSlide key={index} className="recomend-nft-swiper__item">
                <RenderListItem item={item} price="price" withoutLink />
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="swiper-button-next">
          <NextIcon />
        </div>
      </div>
    </>
  );
};

export default RecomendNftSlide;
