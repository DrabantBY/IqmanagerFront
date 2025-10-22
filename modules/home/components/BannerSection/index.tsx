import type { HomeTypes } from '@home/types';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import { API, SWIPER_DELAY, SWIPER_SPEED } from '@common/const';
import { useScreenSize } from '@common/hooks';
import { divideTextList } from '@common/utils';

import { SantaClausBanner } from '@banners/SantaClausBanner';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import ArrowPrevIcon from 'public/assets/svg/arrow-prev.svg';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import styles from './styles.module.scss';

type BannerSectionProps = {
  banners: HomeTypes.Banner[];
};

export const BannerSection = ({ banners }: BannerSectionProps) => {
  const mobile = useScreenSize();
  const backgroundImageSrc = `/assets/banners/tape${mobile ? '_mobile' : ''}.svg`;

  return (
    <section>
      <div className="__container">
        <Swiper
          className={styles.bannerSwiper}
          modules={[Autoplay, Pagination, Navigation]}
          slidesPerView={1}
          spaceBetween={24}
          speed={SWIPER_SPEED}
          autoplay={{
            delay: SWIPER_DELAY,
          }}
          autoHeight
          pagination={{ clickable: true }}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
        >
          <SwiperSlide>
            <SantaClausBanner />
          </SwiperSlide>

          {banners.map(
            ({
              id,
              title,
              tagline,
              linkPresence,
              linkAddress,
              linkInscription,
              bannerBackgroundImage,
            }) => (
              <SwiperSlide
                key={id}
                className={styles.bannerSlide}
                style={{
                  backgroundImage: `url(${backgroundImageSrc}), url(${API.CLIENT.IMAGE(bannerBackgroundImage)})`,
                }}
              >
                <p className={styles.bannerTagline}>{tagline}</p>

                <ul className={styles.bannerTitle}>
                  {divideTextList(title ?? '').map((chunk, index) => (
                    <li key={index}>{chunk}</li>
                  ))}
                </ul>

                {!linkPresence ? null : (
                  <Link className={styles.bannerLink} href={linkAddress || '#'}>
                    {linkInscription}
                  </Link>
                )}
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
      </div>
    </section>
  );
};
