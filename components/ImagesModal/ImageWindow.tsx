import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ImageType } from '../../store/Posts/postByIdSlice';
import fallbackBase64Img from '../../utils/fallbackBase64Img';
import AspectImage from '../UI/Images/AspectImage';
import { CLIENT_SERVER_BASE } from '../../consts/url';

interface Props {
  images: ImageType[];
  currentImage: number;
}
const ImageWindow = ({ images, currentImage }: Props) => {
  const [mouseX, setMouseX] = useState(50);
  const [mouseY, setMouseY] = useState(50);

  const [zoom, setZoom] = useState(false);
  const toggleZoomOn = () => {
    setZoom(true);
  };
  const imageWindowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const refCopy = imageWindowRef.current;
    if (!refCopy) return;
    const callback = (e: MouseEvent) => {
      const rect = refCopy.getBoundingClientRect();
      setMouseX((e.clientX - rect.left) / refCopy.clientWidth - 0.5);
      setMouseY((e.clientY - rect.top) / refCopy.clientHeight - 0.5);
    };
    if (refCopy) {
      refCopy.addEventListener('mousemove', callback);
    }
    return () => {
      if (refCopy) {
        refCopy.removeEventListener('mousemove', callback);
      }
    };
  }, []);
  return (
    <div
      onClick={toggleZoomOn}
      ref={imageWindowRef}
      className="w-full pointer-events-none lg:cursor-zoom-in lg:pointer-events-auto h-auto lg:max-w-[620px] xl:max-w-[768px]"
    >
      <AspectImage heightAspect={3} widthAspect={4}>
        <Image
          className={zoom ? 'opacity-0' : 'opacity-100'}
          src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${images[currentImage].path}`}
          layout="fill"
          objectFit="contain"
          blurDataURL={fallbackBase64Img}
          placeholder="blur"
          alt={`Photo ${images[currentImage].id}`}
        />
        {zoom && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setZoom(false);
            }}
            style={{
              transform: `translateX(${-mouseX * 100}%) translateY(${
                -mouseY * 100
              }%) scale(2)`,
            }}
            className="w-full h-full relative cursor-zoom-out "
          >
            <Image
              src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${images[currentImage].path}`}
              layout="fill"
              blurDataURL={fallbackBase64Img}
              placeholder="blur"
              objectFit="contain"
              alt={`Photo ${images[currentImage].id}`}
            />
          </div>
        )}{' '}
      </AspectImage>
    </div>
  );
};

export default ImageWindow;
