import { ZoomInIcon } from '@heroicons/react/outline';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ImageType, VideoType } from '../../../../../store/Posts/postByIdSlice';
import fallbackBase64Img from '../../../../../utils/fallbackBase64Img';
import { ImagesModal } from '../../../../ImagesModal/ImagesModal';
import VideoModal from '../../../../ImagesModal/VideoModal';
import PreviewCarousel from './PhotosCarousel';
import VideosCarousel from './VideosCarousel';
import clsx from 'clsx';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';

interface Props {
  photos: ImageType[];
  videos: VideoType[];
  width?: number | string;
}
const PhotosContainer = ({ photos, videos }: Props) => {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoType>(
    () => videos[0] || { id: 0, path: '' },
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [showImagesModal, setShowImagesModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const photosMaxQuantity = photos.slice(0, 4);
  const videosMaxQuantity = videos.slice(0, 4);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () => setCurrentPhoto(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      setCurrentPhoto(index);
    },
    [emblaApi],
  );

  return (
    <div
      id="PHOTOS_CONTAINER"
      className="shrink-0 flex flex-col w-full max-w-[410px] md:w-[410px]"
    >
      <ImagesModal
        images={photosMaxQuantity}
        showImagesModal={showImagesModal}
        setShowImagesModal={setShowImagesModal}
        selectedImage={currentPhoto}
      />
      <VideoModal
        data={selectedVideo}
        showVideoModal={showVideoModal}
        setShowVideoModal={setShowVideoModal}
      />
      <div className="flex relative w-full flex-col-reverse gap-y-2">
        <div>
          <PreviewCarousel
            media={photosMaxQuantity}
            currentPhoto={currentPhoto}
            setCurrentPhoto={scrollTo}
          />
          {videos.length > 0 && Boolean(videos[0]?.path) && (
            <VideosCarousel
              setShowVideoModal={setShowVideoModal}
              showVideoModal={showVideoModal}
              videos={videosMaxQuantity}
              selectedVideo={selectedVideo}
              setSelectedVideo={setSelectedVideo}
            />
          )}
        </div>

        <div className="relative flex items-center">
          <div
            onClick={() => setShowImagesModal(true)}
            className="absolute h-10 w-10 bg-white z-10 opacity-50 hover:opacity-100 transition-opacity cursor-pointer rounded-full flex justify-center items-center p-2 top-5 right-5"
          >
            <ZoomInIcon className="h-full w-full p-[2px]" />
          </div>

          <div ref={emblaRef} className="overflow-hidden w-full h-full">
            <div className="flex">
              {photosMaxQuantity.map((img, index) => (
                <div
                  key={`carousel-photo-${index}`}
                  className="relative flex-[0_0_100%] select-none md:rounded-iqL sm:rounded-iqM overflow-hidden sm:w-full aspect-[4/3] md:w-[400px] md:h-[311px] min-h-[229px] flex items-center justify-center"
                >
                  <Image
                    alt="current post image"
                    objectFit="cover"
                    layout="fill"
                    objectPosition="top"
                    key={`${img.path}`}
                    src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${img.path}`}
                    className="pointer-events-none"
                    placeholder="blur"
                    blurDataURL={fallbackBase64Img}
                  />
                </div>
              ))}
            </div>
          </div>

          {photos.length > 1 && (
            <div className="flex absolute bottom-[-20px] w-full h-10 items-center justify-center gap-x-2 max-w-[260px] sm:max-w-xs">
              {photos.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  onClick={() => scrollTo(index)}
                  className={clsx(
                    'h-2 w-2 mx-1 rounded-full transition-colors duration-300',
                    index === currentPhoto ? 'bg-indigo-800' : 'bg-slate-300',
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotosContainer;
