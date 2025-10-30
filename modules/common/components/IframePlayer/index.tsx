import type { PostType } from '@common/types';
import type { ReactNode } from 'react';

import { memo } from 'react';

import { DialogModalShell, IframeVideo, VideoPlayer } from '@common/ui';
import { checkVideoExt } from '@common/utils';

type IframePlayerProps = {
  children: (fn: () => void) => ReactNode;
  video: PostType.VideoSet;
};

export const IframePlayer = memo(({ children, video }: IframePlayerProps) => {
  return (
    <DialogModalShell
      title={`Видео по ссылке: ${video.path}`}
      openButton={(openModal) => children(openModal)}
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
