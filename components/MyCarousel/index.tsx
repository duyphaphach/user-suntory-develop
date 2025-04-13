import { Carousel } from 'antd';
import cx from 'classnames';

import ArrowBack from 'public/svg/arrow_back_ios';
import ArrowForward from 'public/svg/arrow_forward_ios';

const MyCarousel = ({ children, className }: { children: any; className?: string }) => {
  return (
    <div className={cx('my-carousel', className)}>
      <Carousel
        autoplay
        autoplaySpeed={6000}
        draggable
        swipeToSlide
        dots
        slidesToScroll={1}
        infinite
        arrows
        prevArrow={
          <div>
            <ArrowBack />
          </div>
        }
        nextArrow={
          <div>
            <ArrowForward />
          </div>
        }
      >
        {children}
      </Carousel>
    </div>
  );
};
export default MyCarousel;
