import Image from 'next/image';
import { ImageType } from '../../../../../store/Posts/postByIdSlice';
// import AspectImage from '../../../../UI/Images/AspectImage';
import fallbackBase64Img from '../../../../../utils/fallbackBase64Img';
import clsx from 'clsx';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/outline';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';

interface Props {
  media: ImageType[];
  currentPhoto?: number | null;
  setCurrentPhoto?: React.Dispatch<React.SetStateAction<number>>;
}

const PhotosCarousel = ({
  media,
  currentPhoto = null,
  setCurrentPhoto,
}: Props) => {
  const THUMB_WIDTH = 70;
  const GAP = 8;
  const WINDOW = 4;

  const safeIndex = currentPhoto ?? 0;

  const decrementCurrentIndex = () => {
    if (setCurrentPhoto && currentPhoto !== null) {
      setCurrentPhoto(currentPhoto === 0 ? 0 : currentPhoto - 1);
    }
  };

  const incrementCurrentIndex = () => {
    if (setCurrentPhoto && currentPhoto !== null) {
      setCurrentPhoto(
        currentPhoto === media.length - 1 ? media.length - 1 : currentPhoto + 1,
      );
    }
  };

  const rawOffset =
  (THUMB_WIDTH + GAP) * Math.max(safeIndex - Math.floor(WINDOW / 2), 0);

  const maxOffset =
    media.length <= WINDOW
      ? 0
      : (media.length - WINDOW) * (THUMB_WIDTH + GAP);

  const offset = Math.min(rawOffset, maxOffset);

  return (
    <div
      className={clsx(
        'shrink-0 w-full flex-row items-center gap-x-3 justify-center flex',
      )}
    >
      <div
        className={clsx(
          {
            'opacity-10 pointer-events-none':
              currentPhoto !== null && currentPhoto < 1,
            'cursor-pointer': currentPhoto !== null && currentPhoto >= 1,
          },
          'flex justify-center items-center w-[30px] h-[30px] rounded-full bg-iqBg hover:bg-iqGray transition-colors',
        )}
        onClick={decrementCurrentIndex}
      >
        <ArrowLeftIcon
          strokeWidth={4}
          className="h-[15px] w-[15px] stroke-iqGradientColor"
        />
      </div>

      <div className="relative w-[300px] h-[70px] overflow-hidden">
        <div
          className="absolute top-1/2 -translate-y-1/2 flex gap-x-2"
          style={{
            transform: `translate(-${offset}px, -50%)`,
            transition: '0.3s ease',
          }}
        >
          {media.map((item, index) => (
            <div
              onClick={() => {
                if (setCurrentPhoto) {
                  setCurrentPhoto(index);
                }
              }}
              key={`video-thumbnail-${index}`}
              className={clsx(
                {
                  'border-2 border-iqPurple':
                    (currentPhoto || currentPhoto === 0) &&
                    currentPhoto === index,
                },
                'w-[70px] h-[53px] cursor-pointer relative overflow-hidden rounded-[10px] flex items-center justify-center',
              )}
            >
              {/* <AspectImage > */}
              <Image
                className={clsx(
                  {
                    'scale-[1.05]':
                      (currentPhoto || currentPhoto === 0) &&
                      currentPhoto === index,
                  },
                  'rounded-[10px]',
                )}
                blurDataURL={fallbackBase64Img}
                placeholder="blur"
                objectFit="cover"
                objectPosition="top"
                layout="fill"
                src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${item.path}`}
                alt="photo carousel preview"
              />
              {/* </AspectImage> */}
              <div
                className={clsx(
                  {
                    'bg-transparent':
                      (currentPhoto || currentPhoto === 0) &&
                      index === currentPhoto,
                    'bg-white/40': !(
                      (currentPhoto || currentPhoto === 0) &&
                      index === currentPhoto
                    ),
                  },
                  'transition-colors absolute w-full h-full flex items-center justify-center rounded-[10px] hover:bg-transparent fill-indigo-800',
                )}
              ></div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={clsx(
          {
            'opacity-10 pointer-events-none':
              currentPhoto !== null && currentPhoto === media.length - 1,
            'cursor-pointer':
              currentPhoto !== null && currentPhoto !== media.length - 1,
          },
          'flex justify-center items-center w-[30px] h-[30px] rounded-full bg-iqBg hover:bg-iqGray transition-colors',
        )}
        onClick={incrementCurrentIndex}
      >
        <ArrowRightIcon
          strokeWidth={4}
          className="h-[15px] w-[15px] stroke-iqGradientColor"
        />
      </div>
    </div>
  );
};

export default PhotosCarousel;
