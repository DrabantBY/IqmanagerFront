import { ZoomInIcon } from '@heroicons/react/outline';
import Image from 'next/image';
import { useState } from 'react';
import SwipeableViews from 'react-swipeable-views';
import { ImageType, VideoType } from '../../../../../store/Posts/postByIdSlice';
import fallbackBase64Img from '../../../../../utils/fallbackBase64Img';
import { ImagesModal } from '../../../../ImagesModal/ImagesModal';
import VideoModal from '../../../../ImagesModal/VideoModal';
import PreviewCarousel from './PhotosCarousel';
import VideosCarousel from './VideosCarousel';
import clsx from 'clsx';
import st from './Media.module.scss';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';

interface Props {
  photos: ImageType[];
  videos: VideoType[];
  width?: number | string;
}
const PhotosContainer = ({ photos, videos }: Props) => {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoType>(() => {
    return videos[0]
      ? videos[0]
      : {
        id: 0,
        path: '',
      };
  });

  const photosMaxQuantity = photos.slice(0, 4);
  const videosMaxQuantity = videos.slice(0, 4);

  const handleChangeIndex = (index: number) => {
    setCurrentPhoto(index);
  };

  const [showImagesModal, setShowImagesModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div
      id="PHOTOS_CONTAINER"
      className={clsx('shrink-0 flex flex-col', st.container)}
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
            // alignment="VERTICAL"
            currentPhoto={currentPhoto}
            setCurrentPhoto={setCurrentPhoto}
          />
          {/* VIDEO SECTION */}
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
          <SwipeableViews
            index={currentPhoto}
            onChangeIndex={handleChangeIndex}
            className="w-full h-full"
            slideStyle={{ paddingLeft: '5px', paddingRight: '5px' }}
            enableMouseEvents
          >
            {photosMaxQuantity.map((img, index) => (
              <div
                key={`carousel-photo-${index}`}
                className="relative select-none md:rounded-iqL sm:rounded-iqM overflow-hidden sm:w-full aspect-[4/3] md:w-[400px] md:h-[311px] min-h-[229px] flex items-center justify-center"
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
          </SwipeableViews>

          {/* DOTS UNDER THE MAIN PHOTO */}
          {/* {photos.length > 1 && (
            <div className="flex relative mt-0 md:mt-4 lg:mt-2 w-full h-10 items-center justify-center max-w-[260px] sm:max-w-xs overflow-hidden">
              {photos.map((i, index) => (
                <div
                  style={{
                    transform: `translateX(${
                      -35 * currentPhoto + 35 * index
                    }px)`,
                    transition: 'all 0.1s linear',
                  }}
                  onClick={() => handleChangeIndex(index)}
                  key={`carousel-indicator-btn-${index}`}
                  className={clsx(
                    {
                      'bg-indigo-800': index === currentPhoto,
                      'bg-slate-300': index !== currentPhoto,
                    },
                    'flex p-1 my-2 md:my-4  h-2 w-2 mx-2 rounded-full cursor-pointer transition-colors duration-300 absolute',
                  )}
                ></div>
              ))}
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default PhotosContainer;
