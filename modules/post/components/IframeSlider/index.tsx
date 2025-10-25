import type { PostType } from '@common/types';

import { memo } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';

import { IframeSlide } from '@post/components';

// import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
// import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';

import 'swiper/css';
import 'swiper/css/navigation';

import styles from './styles.module.scss';

type IframeSliderProps = {
  videoList: PostType.VideoSet[];
};

export const IframeSlider = memo(({ videoList }: IframeSliderProps) => {
  return (
    <Swiper
      // className={styles.bannerSwiper}
      // modules={[Navigation]}
      slidesPerView={4}
      spaceBetween={8}
      autoHeight
      // navigation={{
      //   nextEl: '.swiper-button-next',
      //   prevEl: '.swiper-button-prev',
      // }}
    >
      {videoList.map((video) => (
        <SwiperSlide key={video.id}>
          <IframeSlide video={video} />
        </SwiperSlide>
      ))}

      {/*<button type="button" className="swiper-button-next">*/}
      {/*  <ArrowNextIcon />*/}
      {/*</button>*/}
      {/*<button type="button" className="swiper-button-prev">*/}
      {/*  <ArrowPrevIcon />*/}
      {/*</button>*/}
    </Swiper>
  );
});
