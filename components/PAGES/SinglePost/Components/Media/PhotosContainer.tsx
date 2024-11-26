import { ZoomInIcon } from "@heroicons/react/outline";
import Image from "next/image";
import { useState } from "react";
import SwipeableViews from "react-swipeable-views";
import { ImageType, VideoType } from "../../../../../store/Posts/postByIdSlice";
import fallbackBase64Img from "../../../../../utils/fallbackBase64Img";
import { ImagesModal } from "../../../../ImagesModal/ImagesModal";
import VideoModal from "../../../../ImagesModal/VideoModal";
import PreviewCarousel from "./PhotosCarousel";
import VideosCarousel from "./VideosCarousel";

interface Props {
  photos: ImageType[];
  videos: VideoType[];
}
const PhotosContainer = ({ photos, videos }: Props) => {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoType>(() => {
    return videos[0]
      ? videos[0]
      : {
          id: 0,
          path: "",
        };
  });

  const handleChangeIndex = (index) => {
    setCurrentPhoto(index);
  };

  const [showImagesModal, setShowImagesModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className=" w-full md:w-fit shrink-0  flex flex-col h-fit items-center md:items-end justify-center mb-4 ">
      <ImagesModal
        images={photos}
        showImagesModal={showImagesModal}
        setShowImagesModal={setShowImagesModal}
        selectedImage={currentPhoto}
      />
      <VideoModal
        data={selectedVideo}
        showVideoModal={showVideoModal}
        setShowVideoModal={setShowVideoModal}
      />
      <div className="flex relative w-full md:w-fit justify-center h-full">
        <div className="hidden lg:block">
          <PreviewCarousel
            media={photos}
            alignment="VERTICAL"
            currentPhoto={currentPhoto}
            setCurrentPhoto={setCurrentPhoto}
          />
        </div>

        <div className=" w-full relative h-auto  sm:w-[512px] md:w-[420px] lg:mt-10 flex flex-col items-center ">
          <div
            onClick={() => setShowImagesModal(true)}
            className="absolute h-10 w-10 bg-white z-10 opacity-50 hover:opacity-100 transition-opacity cursor-pointer rounded-full p-2 top-3 right-3"
          >
            <ZoomInIcon className="h-full w-full p-[2px]" />
          </div>
          <SwipeableViews
            index={currentPhoto}
            onChangeIndex={handleChangeIndex}
            className="w-full h-full aspect-w-1 aspect-h-1 "
            slideStyle={{ padding: "5px" }}
            enableMouseEvents
          >
            {photos.map((img, index) => (
              <div
                key={`carousel-photo-${index}`}
                className={`relative select-none  rounded-xl overflow-hidden w-full h-auto aspect-w-1 aspect-h-1  flex items-center justify-center`}
              >
                <Image
                  alt="current post image"
                  objectFit="cover"
                  layout="fill"
                  src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${img.path}`}
                  className="pointer-events-none"
                  placeholder="blur"
                  blurDataURL={fallbackBase64Img}
                />
              </div>
            ))}
          </SwipeableViews>

          {/* DOTS UNDER THE MAIN PHOTO */}
          {photos.length > 1 && (
            <div
              className={`flex relative mt-0 md:mt-4 lg:mt-2 w-full h-10 items-center justify-center max-w-[260px] sm:max-w-xs overflow-hidden`}
            >
              {photos.map((i, index) => (
                <div
                  style={{
                    transform: `translateX(${
                      -35 * currentPhoto + 35 * index
                    }px)`,
                    transition: "all 0.1s linear",
                  }}
                  onClick={() => handleChangeIndex(index)}
                  key={`carousel-indicator-btn-${index}`}
                  className={` flex p-1 my-2 md:my-4  h-2 w-2 mx-2 rounded-full cursor-pointer ${
                    index === currentPhoto ? "bg-indigo-800" : "bg-slate-300"
                  } transition-colors duration-300
                  absolute
                  
                  `}
                ></div>
              ))}
            </div>
          )}
          {/* VIDEO SECTION */}
          {videos.length > 0 && (
            <VideosCarousel
              setShowVideoModal={setShowVideoModal}
              showVideoModal={showVideoModal}
              videos={videos}
              selectedVideo={selectedVideo}
              setSelectedVideo={setSelectedVideo}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotosContainer;
