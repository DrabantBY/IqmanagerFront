import type { PostType } from '@common/types';

import { memo } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

import { IframeSlide } from './IframeSlide';

import 'swiper/css';

import styles from './styles.module.scss';

type IframeSliderProps = {
  videoList: PostType.VideoSet[];
};

export const IframeSlider = memo(({ videoList }: IframeSliderProps) => {
  return (
    <Swiper slidesPerView={4} spaceBetween={8} autoHeight>
      {videoList.map((video) => (
        <SwiperSlide key={video.id}>
          <IframeSlide video={video} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
});
