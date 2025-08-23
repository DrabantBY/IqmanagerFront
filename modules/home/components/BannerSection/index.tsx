import type { HomeTypes } from '@home/types';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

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

const BANNERS_DATA = [
  {
    text: 'Берем на себя все заботы :)',
    title: 'Все для организации\nпраздника мечты',
    label: 'Смотреть категории',
    href: '/categories',
  },

  {
    text: 'Сделаем праздник незабываемым!',
    title: 'Детский праздник\nЛучшая цена 2025 года!',
    label: 'Смотреть категории',
    href: '/categories',
  },

  {
    text: 'Ваш праздник — ваши правила',
    title: 'Соберите праздник сами!\nВыгодно с гарантией\nкачества!',
    label: 'Смотреть категории',
    href: '/categories',
  },

  {
    text: 'Мы ценим ваше время',
    title: '1.Выберите услугу.\n2.Оформите заказ.\n3.Оплатите онлайн.',
    label: 'Смотреть категории',
    href: '/categories',
  },

  {
    text: 'Берем на себя все заботы :)',
    title:
      'Нет свободного времени?\nЗвоните 8-495-783-48-50\nили оставьте заявку',
    label: 'Оставить заявку',
  },

  {
    text: 'Праздник там, где вы!',
    title: 'Заказы из регионов РФ\nи других стран —\nчерез заявку',
    label: 'Оставить заявку',
  },
];

type BannerSectionProps = {
  banners: HomeTypes.Banner[];
};

export const BannerSection = ({ banners }: BannerSectionProps) => {
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const mobile = useResizeObserver();
  const dispatch = useAppDispatch();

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
          {BANNERS_DATA.map(({ text, title, label, href }, index) => (
            <SwiperSlide key={index} className={styles.bannerItem}>
              <p className={styles.bannerText}>{text}</p>

              <ul className={styles.bannerTitle}>
                {divideTextList(title).map((chunk, index) => (
                  <li key={index}>{chunk}</li>
                ))}
              </ul>

              {href ? (
                <Link className={styles.bannerLink} href={href}>
                  {label}
                </Link>
              ) : (
                <button
                  className={styles.bannerLink}
                  type="button"
                  onClick={onClick}
                >
                  {label}
                </button>
              )}
            </SwiperSlide>
          ))}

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
