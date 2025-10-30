import type { PostType } from '@common/types';

import { memo } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

import { IframePlayer } from '@common/components';
import { Picture } from '@common/ui';
import { parsePosterSrc } from '@common/utils';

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
          <IframePlayer video={video}>
            {(openModal) => (
              <Picture
                classFigure={styles.iframeFigure}
                classImage={styles.iframeImage}
                src={video.preview?.previewKey ?? parsePosterSrc(video.path)}
                alt="video preview"
                sizes="100px"
                unoptimized={!video.preview?.previewKey}
                onClick={openModal}
              />
            )}
          </IframePlayer>
        </SwiperSlide>
      ))}
    </Swiper>
  );
});
