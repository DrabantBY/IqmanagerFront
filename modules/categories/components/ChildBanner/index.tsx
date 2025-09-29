import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { ApplicationBtn } from '@common/ui';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';

import styles from './styles.module.scss';

type ChildBannerProps = {
  data: { text: string; type?: 'REQUEST' }[];
};

export const ChildBanner = ({ data }: ChildBannerProps) => {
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
        <SwiperSlide className={styles.banner}>
          <p className={styles.bannerTag}>
            Хотите детский праздник, о котором говорят все?
          </p>
          <h2 className={styles.bannerTitle}>
            праздник под ключ <br />
            <span>+ оформление шариками в подарок!</span>
          </h2>
          <p className={styles.bannerSubtitle}>
            Поможем организовать праздник мечты любого ребенка на любой бюджет!
          </p>

          <ApplicationBtn
            className={styles.bannerBtn}
            type="REQUEST"
            label="оставить заявку"
          />
        </SwiperSlide>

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
