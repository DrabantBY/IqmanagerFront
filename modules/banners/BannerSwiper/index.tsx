import type { ReactNode } from 'react';

import { Children } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { SWIPER_SPEED, SWIPER_DELAY } from '@common/const';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';

import 'swiper/css';
import 'swiper/css/navigation';

import styles from './styles.module.scss';

type BannerSwiperProps = {
  children: ReactNode;
};

export const BannerSwiper = ({ children }: BannerSwiperProps) => {
  return (
    <Swiper
      className={styles.bannerSwiper}
      modules={[Autoplay, Navigation]}
      spaceBetween={10}
      speed={SWIPER_SPEED}
      autoplay={{
        delay: SWIPER_DELAY,
      }}
      autoHeight
      navigation={{
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      }}
    >
      {Children.map(children, (child, index) => (
        <SwiperSlide key={index}>{child}</SwiperSlide>
      ))}

      <button type="button" className="swiper-button-next">
        <ArrowNextIcon />
      </button>
      <button type="button" className="swiper-button-prev">
        <ArrowPrevIcon />
      </button>
    </Swiper>
  );
};
