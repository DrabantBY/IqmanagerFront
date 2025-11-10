import type { PostType } from '@common/types';

import { GallerySlider, IframeSlider } from '@post/components';

interface Props {
  photos: PostType.ImageSet[];
  videos: PostType.VideoSet[];
}
const PhotosContainer = ({ photos, videos }: Props) => {
  return (
    <div className="shrink-0 w-full md:max-w-[410px]">
      <div>
        {photos.length > 0 ? (
          <GallerySlider imageList={photos as PostType.ImageSet[]} />
        ) : null}

        {videos.length > 0 ? (
          <IframeSlider videoList={videos as PostType.VideoSet[]} />
        ) : null}
      </div>
    </div>
  );
};

export default PhotosContainer;
