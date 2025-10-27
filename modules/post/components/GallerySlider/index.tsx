import type { PostType } from '@common/types';
import type { Swiper as SwiperType } from 'swiper';

import { memo, useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Thumbs } from 'swiper/modules';

import { DialogModalShell, Picture } from '@common/ui';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

import styles from './styles.module.scss';

type GallerySliderProps = {
  imageList: PostType.ImageSet[];
};

export const GallerySlider = memo(({ imageList }: GallerySliderProps) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  return (
    <>
      <Swiper
        className={styles.mainSwiper}
        modules={[Pagination, Thumbs]}
        slidesPerView={1}
        spaceBetween={8}
        autoHeight
        pagination={{ clickable: true }}
        thumbs={{ swiper }}
      >
        {imageList.map(({ id, path }) => (
          <SwiperSlide key={id}>
            <DialogModalShell
              title="Полное изображение"
              openButton={(openModal) => (
                <Picture
                  classFigure={styles.mainFigure}
                  classImage={styles.mainImage}
                  src={path}
                  alt="main picture"
                  sizes="410px"
                  onClick={openModal}
                />
              )}
            >
              {() => (
                <Picture
                  classFigure={styles.zoomFigure}
                  classImage={styles.zoomImage}
                  src={path}
                  alt="zoom picture"
                  sizes="410px"
                />
              )}
            </DialogModalShell>
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        className={styles.gallerySwiper}
        slidesPerView={5}
        spaceBetween={8}
        autoHeight
        watchSlidesProgress
        modules={[Thumbs]}
        onSwiper={setSwiper}
      >
        {imageList.map(({ id, path }) => (
          <SwiperSlide key={id}>
            <Picture
              classFigure={styles.galleryFigure}
              classImage={styles.galleryImage}
              src={path}
              alt="gallery picture"
              sizes="100px"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
});
