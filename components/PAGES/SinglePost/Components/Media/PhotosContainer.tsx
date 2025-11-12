import type { PostType } from '@common/types';

import { GallerySlider, IframeSlider } from '@post/components';

interface Props {
  photos: PostType.ImageSet[];
  videos: PostType.VideoSet[];
}
const PhotosContainer = ({ photos, videos }: Props) => {
  return (
    <div className="m-auto max-w-[350px] md:max-w-[600px]">
      {photos.length > 0 ? (
        <GallerySlider imageList={photos as PostType.ImageSet[]} />
      ) : null}

      {videos.length > 0 ? (
        <IframeSlider videoList={videos as PostType.VideoSet[]} />
      ) : null}
    </div>
  );
};

export default PhotosContainer;
