import { memo } from 'react';

import { API } from '@common/const';

import styles from './styles.module.scss';

type VideoPlayerProps = {
  src: string;
};

export const VideoPlayer = memo(({ src }: VideoPlayerProps) => {
  return (
    <div className={styles.videoShell}>
      <video
        className={styles.videoPlayer}
        src={API.CLIENT.VIDEO(src)}
        // crossOrigin="use-credentials"
        controls
      />
    </div>
  );
});
