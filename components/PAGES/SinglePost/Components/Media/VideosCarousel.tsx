import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/outline';
import { PlayIcon } from '@heroicons/react/solid';
import { IconButton } from '@mui/material';
import clsx from 'clsx';
import Image from 'next/image';
import { Dispatch, SetStateAction, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  CLIENT_SERVER_BASE,
  PERFORMER_SERVER_BASE,
} from '../../../../../consts/url';
import { VideoType } from '../../../../../store/Posts/postByIdSlice';
import { AppState } from '../../../../../store/store';
import fallbackBase64Img from '../../../../../utils/fallbackBase64Img';
import { CloseIcon } from '../../../../UI/Icons';

interface Props {
  videos: VideoType[];
  showVideoModal: boolean;
  setShowVideoModal: Dispatch<SetStateAction<boolean>>;
  selectedVideo: VideoType;
  setSelectedVideo: Dispatch<SetStateAction<VideoType>>;
  isEditable?: boolean;
  onDeleteVideo?: (key: string, id: number) => void;
}

const VideosCarousel = ({
  videos,
  setSelectedVideo,
  setShowVideoModal,
  isEditable = false,
  onDeleteVideo,
}: Props) => {
  const [increment, setIncrement] = useState(0);
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const baseUrl =
    userRole === 'ROLE_PERFORMER' ? PERFORMER_SERVER_BASE : CLIENT_SERVER_BASE;

  const decrementCurrentIndex = () => {
    setIncrement(increment === 0 ? 0 : increment - 1);
  };

  const incrementCurrentIndex = () => {
    setIncrement(
      increment === videos.length - 1 ? videos.length - 1 : increment + 1,
    );
  };

  // get video id to get a preview from https://img.youtube.com/vi/### ID ###/0.jpg

  const getVideoId = (
    path: string | null,
  ): { id: string | null; service: string | null } => {
    if (!path) return { id: null, service: null };

    // Check for YouTube video
    if (
      path.includes('youtube.com') ||
      path.includes('youtu.be') ||
      path.includes('/embed/')
    ) {
      const idMatch = path.match(/(?:embed\/|v=|youtu\.be\/)([^?&/]+)/);
      return { id: idMatch ? idMatch[1] : null, service: 'youtube' };
    }

    // Check for Rutube video
    if (path.includes('rutube.ru')) {
      const idMatch = path.match(/video\/([a-f0-9]{32})/);
      return { id: idMatch ? idMatch[1] : null, service: 'rutube' };
    }

    return { id: null, service: null };
  };

  return (
    <div className="shrink-0 w-full justify-center h-auto mt-5 flex items-center">
      <div
        className={clsx(
          {
            'opacity-10 pointer-events-none': increment === 0,
            'cursor-pointer': increment !== 0,
          },
          'flex justify-center items-center w-[30px] h-[30px] rounded-full bg-iqBg hover:bg-iqGray transition-colors mr-3',
        )}
        onClick={decrementCurrentIndex}
        // onClick={() => {
        //   setIncrement(Math.max(0, increment - 1));
        // }}
      >
        <ArrowLeftIcon
          strokeWidth={4}
          className="h-[15px] w-[15px] stroke-iqGradientColor"
        />
      </div>
      {/* <ChevronLeftIcon
        onClick={() => {
          setIncrement(Math.max(0, increment - 1));
        }}
        className={clsx(
          {
            'opacity-10 cursor-default': increment === 0,
            'opacity-100 cursor-pointer text-slate-500/80 hover:text-indigo-800':
              increment !== 0,
          },
          'h-10 w-10 mr-4',
        )}
      /> */}
      <div className="relative w-[300px] h-[70px] overflow-hidden">
        <div
          className={clsx(
            'transition-all absolute flex w-full h-full flex-row gap-x-2 justify-center items-center',
          )}
          style={{
            // transform: `translateY(-${80 * (currentPhoto - 2)}px)`,
            transition: `0.3s ease`,
          }}
        >
          {videos.map((video, index) => {
            const { id, service } = getVideoId(video.path);
            const thumbnailUrl =
              service === 'youtube'
                ? `https://img.youtube.com/vi/${id}/0.jpg`
                : service === 'rutube'
                  ? `https://rutube.ru/api/video/${id}/thumbnail/?redirect=1`
                  : !service && video?.preview && video.preview.previewKey
                    ? `${CLIENT_SERVER_BASE}/api/downloadImage?key=${video.preview.previewKey}`
                    : fallbackBase64Img;
            return (
              <div
                onClick={() => {
                  setSelectedVideo(video);
                  setShowVideoModal(true);
                  setIncrement(index);
                }}
                key={`video-carousel-video-${video.path}-${index}`}
                className={clsx(
                  {
                    'border-2 border-iqPurple':
                      (increment || increment === 0) && increment === index,
                  },
                  'transition-all relative w-[70px] h-[53px] cursor-pointer rounded-[10px] flex items-center justify-center',
                )}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    blurDataURL={fallbackBase64Img}
                    placeholder="blur"
                    className={clsx(
                      {
                        'scale-[1.05]':
                          (increment || increment === 0) && increment === index,
                      },
                      'rounded-[10px] transition-transform duration-300',
                    )}
                    alt="video preview"
                    objectFit="cover"
                    objectPosition="top"
                    layout="fill"
                    src={thumbnailUrl}
                    unoptimized
                  />
                  <PlayIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-sky-900 stroke-1 stroke-white z-10 transition-opacity duration-300 group-hover:opacity-0" />
                </div>
                {isEditable && onDeleteVideo && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteVideo(video.path, video.id);
                    }}
                    className="absolute -top-3 -right-3 bg-white rounded-full p-1 shadow-lg hover:bg-gray-200 z-50"
                  >
                    <CloseIcon
                      width={13}
                      height={13}
                      className=" text-iqGray hover:fill-iqDarkGray h-[13px] w-[13px]"
                    />
                  </div>
                )}
                <div
                  className={clsx(
                    {
                      'bg-transparent':
                        (increment || increment === 0) && index === increment,
                      'bg-white/40': !(
                        (increment || increment === 0) &&
                        index === increment
                      ),
                    },
                    'transition-all animate-fadein duration-300 absolute w-full h-full flex items-center justify-center rounded-[10px] hover:bg-transparent fill-indigo-800',
                  )}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={clsx(
          {
            'opacity-10 pointer-events-none': videos.length <= 1,
            'cursor-pointer': videos.length > 1,
          },
          'flex justify-center items-center w-[30px] h-[30px] rounded-full bg-iqBg hover:bg-iqGray transition-colors ml-3',
        )}
        onClick={incrementCurrentIndex}
        // onClick={() => {
        //   if (videos.length <= 1) {
        //     return;
        //   }
        //   setIncrement((increment + 1) % videos.length);
        // }}
      >
        <ArrowRightIcon
          strokeWidth={4}
          className="h-[15px] w-[15px] stroke-iqGradientColor"
        />
      </div>
      {/* <ChevronRightIcon
        onClick={() => {
          if (videos.length <= 1) {
            return;
          }
          setIncrement((increment + 1) % videos.length);
        }}
        className={clsx(
          {
            'opacity-100 hover:text-indigo-800 cursor-pointer':
              videos.length > 1,
            'opacity-20 cursor-default': videos.length <= 1,
          },
          'h-10 w-10 ml-4 cursor-pointer text-slate-500/80',
        )}
      /> */}
    </div>
  );
};

export default VideosCarousel;
