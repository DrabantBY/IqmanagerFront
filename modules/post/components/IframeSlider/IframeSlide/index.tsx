import type { PostType } from '@common/types';

import { memo } from 'react';

import { DialogModalShell, Picture } from '@common/ui';
import { checkVideoExt, parsePosterSrc } from '@common/utils';

import { IframeVideo } from '../IframeVideo';
import { VideoPlayer } from '../VideoPlayer';

import styles from './styles.module.scss';

type IframeSlideProps = {
  video: PostType.VideoSet;
};

export const IframeSlide = memo(({ video }: IframeSlideProps) => {
  return (
    <DialogModalShell
      title={`Видео по ссылке: ${video.path}`}
      openButton={(openModal) => (
        <Picture
          classFigure={styles.iframeFigure}
          classImage={styles.iframeImage}
          src={video.preview?.previewKey ?? parsePosterSrc(video.path)}
          alt="video preview"
          sizes="100px"
          unoptimized
          onClick={openModal}
        />
      )}
    >
      {() =>
        checkVideoExt(video.path) ? (
          <VideoPlayer src={video.path} />
        ) : (
          <IframeVideo url={video.path} />
        )
      }
    </DialogModalShell>
  );
});
