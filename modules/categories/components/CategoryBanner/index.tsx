import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { ApplicationBtn } from '@common/ui';
import { useResizeObserver } from '@common/hooks';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';

import 'swiper/css';
import 'swiper/css/navigation';

import styles from './styles.module.scss';

type CategoryBannerProps = {
  data: Partial<{
    tag: string;
    headers: { title: string; subtitle: string }[];
    text: string;
    actionType: string;
    actionLabel: string;
    bgImage: { mobile: string; desktop: string };
  }>[];
};

export const CategoryBanner = ({ data }: CategoryBannerProps) => {
  const isMobile = useResizeObserver();

  return (
    <Swiper
      className={styles.bannerSwiper}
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
      {data.map(
        (
          { tag, headers, text, actionType, actionLabel, bgImage },
          index: number,
        ) => (
          <SwiperSlide
            className={styles.bannerSlide}
            key={index}
            style={{
              backgroundImage: `url(${isMobile ? bgImage?.mobile : bgImage?.desktop})`,
            }}
          >
            {tag ? <p className={styles.bannerTag}>{tag}</p> : null}

            {!headers
              ? null
              : headers.map(({ title, subtitle }) => (
                  <h2 className={styles.bannerTitle} key={title}>
                    {title}
                    <span>{subtitle}</span>
                  </h2>
                ))}

            {text ? <p className={styles.bannerSubtitle}>{text}</p> : null}

            {actionType && actionLabel ? (
              <ApplicationBtn
                className={styles.bannerBtn}
                type={actionType}
                label={actionLabel}
              />
            ) : null}
          </SwiperSlide>
        ),
      )}

      <button type="button" className="swiper-button-next">
        <ArrowNextIcon />
      </button>
      <button type="button" className="swiper-button-prev">
        <ArrowPrevIcon />
      </button>
    </Swiper>
  );
};
