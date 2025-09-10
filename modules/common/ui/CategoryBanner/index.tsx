import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { ApplicationBtn } from '@common/ui';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';

import 'swiper/css';
import 'swiper/css/navigation';

import styles from './styles.module.scss';

type CategoryBannerProps = {
  data: { text: string; type?: 'REQUEST' }[];
};

export const CategoryBanner = ({ data }: CategoryBannerProps) => {
  return (
    <section className={styles.categoryBannerSection}>
      <Swiper
        className={styles.categoryBannerSwiper}
        modules={[Autoplay, Navigation]}
        spaceBetween={10}
        autoplay={{
          delay: 5000,
        }}
        autoHeight
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
      >
        {data.map(({ text, type }, index) => (
          <SwiperSlide key={index} className={styles.categoryBanner}>
            <p className={styles.categoryBannerText}>{text}</p>
            {type ? (
              <ApplicationBtn
                className={styles.categoryBannerBtn}
                type={type}
                label="оставить заявку"
              />
            ) : null}
          </SwiperSlide>
        ))}

        <button type="button" className="swiper-button-next">
          <ArrowNextIcon />
        </button>
        <button type="button" className="swiper-button-prev">
          <ArrowPrevIcon />
        </button>
      </Swiper>
    </section>
  );
};
