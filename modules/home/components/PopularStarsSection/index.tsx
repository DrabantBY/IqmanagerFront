import type { HomeTypes } from '@home/types';

import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { SWIPER_DELAY, SWIPER_SPEED } from '@common/const';
import { Picture } from '@common/ui';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';
import LongArrowNextIcon from 'public/assets/svg/long-arrow-next.svg';

import 'swiper/css';
import 'swiper/css/navigation';

import styles from './styles.module.scss';

type PopularStarsSectionPropsType = {
  stars: HomeTypes.PopularStar[];
};

export const PopularStarsSection = ({
  stars,
}: PopularStarsSectionPropsType) => {
  return (
    <section id="popularStars" className={styles.starsSection}>
      <div className="__container">
        <h2 className={styles.starsSectionTitle}>
          <Link href={{ pathname: '/posts', query: { id: 72271 } }}>
            Популярные звезды <ArrowNextIcon width={18} height={18} />
          </Link>
        </h2>

        <Swiper
          className={styles.starsSectionSwiper}
          modules={[Autoplay, Navigation]}
          spaceBetween={12}
          speed={SWIPER_SPEED}
          autoplay={{
            delay: SWIPER_DELAY,
          }}
          autoHeight
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          breakpoints={{
            576: {
              slidesPerView: 2,
            },

            992: {
              slidesPerView: 3,
            },

            1240: {
              slidesPerView: 4,
            },
          }}
        >
          {stars.map(({ id, image, name }) => (
            <SwiperSlide key={id}>
              <Link className={styles.starsSectionSlide} href={`/post/${id}`}>
                <Picture
                  classFigure={styles.starsSectionFigure}
                  classImage={styles.starsSectionImage}
                  src={image}
                  sizes="250px"
                />

                <h3 className={styles.starsSectionSubtitle}>
                  {name}
                  <span>
                    <LongArrowNextIcon />
                  </span>
                </h3>
              </Link>
            </SwiperSlide>
          ))}

          <button type="button" className="swiper-button-next">
            <ArrowNextIcon />
          </button>
          <button type="button" className="swiper-button-prev">
            <ArrowPrevIcon />
          </button>
        </Swiper>

        <Link
          className={styles.starsSectionLink}
          href={{ pathname: '/posts', query: { id: 72271 } }}
        >
          смотреть все
        </Link>
      </div>
    </section>
  );
};
