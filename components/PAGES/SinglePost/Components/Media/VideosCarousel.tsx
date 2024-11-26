import { FilmIcon, PlayIcon } from "@heroicons/react/solid";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/solid";
import Image from "next/image";
import { Dispatch, SetStateAction, useState } from "react";
import { VideoType } from "../../../../../store/Posts/postByIdSlice";
import fallbackBase64Img from "../../../../../utils/fallbackBase64Img";

interface Props {
  videos: VideoType[];
  showVideoModal: boolean;
  setShowVideoModal: Dispatch<SetStateAction<boolean>>;
  selectedVideo: VideoType;
  setSelectedVideo: Dispatch<SetStateAction<VideoType>>;
}

const VideosCarousel = ({
  videos,
  selectedVideo,
  setSelectedVideo,
  setShowVideoModal,
  showVideoModal,
}: Props) => {
  const [increment, setIncrement] = useState(0);

  // get video id to get a preview from https://img.youtube.com/vi/### ID ###/0.jpg
  const getVideoId = (path) => {
    const res = path.match(/embed\/\w+/)[0];
    const id = res.split("/")[1];
    return id;
  };

  return (
    <div className="w-full  self-center h-auto mt-5 flex items-center">
      <ChevronLeftIcon
        onClick={() => {
          setIncrement(Math.max(0, increment - 1));
        }}
        className={`h-10 w-10 mr-4  ${
          increment === 0
            ? "opacity-10 cursor-default"
            : "opacity-100 cursor-pointer text-slate-500/80 hover:text-indigo-800"
        }`}
      />
      <div className="relative h-16 w-full flex items-center overflow-hidden">
        {videos.map((video, index) => (
          <div
            onClick={() => {
              setSelectedVideo(video);
              setShowVideoModal(true);
            }}
            style={{
              transform: `translateX(${-80 * increment}px)`,
            }}
            key={`video-carousel-video-${video.path}-${index}`}
            className="flex cursor-pointer group items-center justify-center shrink-0 transition-transform h-16 w-16 mr-4 last:mr-0 relative rounded-lg overflow-hidden"
          >
            <PlayIcon className="h-8 w-8 group-hover:opacity-0 opacity-100 text-sky-900 stroke-1 stroke-white absolute z-10" />
            <Image
              blurDataURL={fallbackBase64Img}
              className="group-hover:opacity-100 opacity-50 transition-opacity duration-75"
              alt="youtube video preview"
              objectFit="cover"
              layout="fill"
              src={`https://img.youtube.com/vi/${getVideoId(video.path)}/0.jpg`}
            />
          </div>
        ))}
      </div>

      <ChevronRightIcon
        onClick={() => {
          if (videos.length <= 1) {
            return;
          }
          setIncrement((increment + 1) % videos.length);
        }}
        className={`h-10 w-10 ml-4 ${
          videos.length > 1
            ? "opacity-100 hover:text-indigo-800 cursor-pointer"
            : "opacity-20 cursor-default"
        } cursor-pointer text-slate-500/80 `}
      />
    </div>
  );
};

export default VideosCarousel;
