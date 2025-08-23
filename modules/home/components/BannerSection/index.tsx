import type { HomeTypes } from '@home/types';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { CLIENT_SERVER_BASE } from 'consts/url';

import { useResizeObserver } from '@common/hooks';
import { divideTextList } from '@common/utils';

import { toggleModalOn } from 'store/Modal/modalSlice';
import { useAppDispatch } from 'store/store';
import { useAvatarDrawerActions } from 'components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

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
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const mobile = useResizeObserver();
  const dispatch = useAppDispatch();
  const backgroundImageSrc = `/assets/banners/tape${mobile ? '_mobile' : ''}.svg`;

  const onClick = () => {
    if (mobile) {
      setDrawerChildren('REQUEST');
      setIsDrawerOpen(true);
    } else {
      dispatch(toggleModalOn('REQUEST'));
    }
  };

  return (
    <section>
      <div className="__container">
        <Swiper
          className={styles.bannerSwiper}
          modules={[Autoplay, Pagination, Navigation]}
          slidesPerView={1}
          spaceBetween={24}
          autoplay={{
            delay: 5000,
          }}
          autoHeight
          pagination={{ clickable: true }}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
        >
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
                  backgroundImage: `url(${backgroundImageSrc}), url(${CLIENT_SERVER_BASE}/api/downloadImage?key=${bannerBackgroundImage})`,
                }}
              >
                <p className={styles.bannerTagline}>{tagline}</p>

                <ul className={styles.bannerTitle}>
                  {divideTextList(title ?? '').map((chunk, index) => (
                    <li key={index}>{chunk}</li>
                  ))}
                </ul>
                <div>{id}</div>
                {linkPresence ? (
                  <Link className={styles.bannerLink} href={linkAddress || '#'}>
                    {linkInscription}
                  </Link>
                ) : (
                  <button
                    className={styles.bannerLink}
                    type="button"
                    onClick={onClick}
                  >
                    {linkInscription}
                  </button>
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
