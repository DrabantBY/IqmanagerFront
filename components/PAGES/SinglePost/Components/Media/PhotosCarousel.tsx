import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/solid";
import { ImageType } from "../../../../../store/Posts/postByIdSlice";
import AspectImage from "../../../../UI/Images/AspectImage";
import fallbackBase64Img from "../../../../../utils/fallbackBase64Img";

interface Props {
  alignment?: "HORIZONTAL" | "VERTICAL";
  media: ImageType[];
  currentPhoto?: number | null;
  setCurrentPhoto?: React.Dispatch<React.SetStateAction<number>>;
}

const PhotosCarousel = ({
  media,
  alignment = "HORIZONTAL",
  currentPhoto = null,
  setCurrentPhoto,
}: Props) => {
  return (
    <div
      className={`${
        alignment === "HORIZONTAL"
          ? "h-16 mt-2 md:mt-8 w-full max-w-lg justify-between items-center  flex-row flex"
          : "md:mr-8 lg:mr-2  h-[512px] w-16 flex-col items-center justify-between hidden md:flex"
      }  shrink-0 `}
    >
      <div
        className={`flex rotate-90 ${
          currentPhoto < 1 ? "opacity-10 pointer-events-none" : "cursor-pointer"
        }`}
        onClick={() => {
          setCurrentPhoto(currentPhoto === 0 ? 0 : currentPhoto - 1);
        }}
      >
        <ChevronLeftIcon className="h-10 w-10" />
      </div>

      <div
        className={` ${
          alignment === "HORIZONTAL"
            ? "w-full h-full md:w-[416px] overflow-hidden"
            : "w-16 h-[416px]  overflow-hidden"
        } relative rounded-md ${
          alignment === "HORIZONTAL" && media.length < 4
            ? "justify-center"
            : "justify-between"
        } `}
      >
        <div
          className={`absolute flex ${
            alignment === "HORIZONTAL"
              ? "w-auto h-full  flex-row"
              : "w-16 h-auto  flex-col"
          }`}
          style={{
            transform: `${
              alignment === "HORIZONTAL"
                ? `translateX(-${80 * (currentPhoto - 2)}px)`
                : `translateY(-${80 * (currentPhoto - 2)}px)`
            }`,
            transition: `0.3s ease`,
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
              className={`
              ${
                (currentPhoto || currentPhoto === 0) &&
                currentPhoto === index &&
                "border-4 border-indigo-500"
              }
              ${
                alignment === "HORIZONTAL"
                  ? "h-full mx-2 first:ml-0  last:mr-0"
                  : "w-full my-2 first:mt-2 last:mb-2 "
              } cursor-pointer relative overflow-hidden  rounded-lg flex items-center justify-center`}
            >
              <AspectImage>
                <Image
                  className={`${
                    (currentPhoto || currentPhoto === 0) &&
                    currentPhoto === index &&
                    "scale-[1.15]"
                  }`}
                  blurDataURL={fallbackBase64Img}
                  objectFit="cover"
                  layout="fill"
                  src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${item.path}`}
                  alt="photo carousel preview"
                />
              </AspectImage>
              <div
                className={`transition-colors ${
                  (currentPhoto || currentPhoto === 0) && index === currentPhoto
                    ? "bg-transparent"
                    : "bg-white/40"
                }  absolute w-full h-full flex items-center justify-center hover:bg-transparent fill-indigo-800`}
              ></div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`flex rotate-90 ${
          currentPhoto === media.length - 1
            ? "opacity-10 pointer-events-none"
            : "cursor-pointer"
        }`}
        onClick={() => {
          setCurrentPhoto(
            currentPhoto === media.length ? media.length : currentPhoto + 1
          );
        }}
      >
        <ChevronRightIcon className="h-10 w-10" />
      </div>
    </div>
  );
};

export default PhotosCarousel;
