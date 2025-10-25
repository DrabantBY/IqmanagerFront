import type { PostType } from '@common/types';

import { memo } from 'react';

import { DialogModalShell, Picture } from '@common/ui';

import styles from './styles.module.scss';
import { IframeVideo } from '@post/components';
import { parsePosterSrc } from '@common/utils';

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
          onClick={openModal}
        />
      )}
    >
      {() => <IframeVideo url={video.path} />}
    </DialogModalShell>
  );
});
