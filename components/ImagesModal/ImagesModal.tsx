import { Dialog, Transition } from '@headlessui/react';
import PrevIcon from 'public/assets/svg/prev.svg';
import NextIcon from 'public/assets/svg/next.svg';
import XCircleIcon from 'public/assets/svg/close.svg';

import clsx from 'clsx';
import Image from 'next/image';
import React, {
  Dispatch,
  Fragment,
  SetStateAction,
  useEffect,
  useState,
} from 'react';
import { ImageType } from '../../store/Posts/postByIdSlice';
import fallbackBase64Img from '../../utils/fallbackBase64Img';
import ImageWindow from './ImageWindow';
import { CLIENT_SERVER_BASE } from '../../consts/url';

interface Props {
  showImagesModal: boolean;
  setShowImagesModal: Dispatch<SetStateAction<boolean>>;
  images: ImageType[];
  selectedImage: number;
}
export const ImagesModal = ({
  showImagesModal,
  setShowImagesModal,
  images,
  selectedImage,
}: Props) => {
  const [currentImage, setCurrentImage] = useState(() => {
    return selectedImage.valueOf();
  });

  useEffect(() => {
    if (showImagesModal) {
      setCurrentImage(selectedImage);
    }
  }, [selectedImage, showImagesModal]);

  function closeModal() {
    setShowImagesModal(false);
  }

  const keyDown = (e: KeyboardEvent) => {
    if (e.code === 'ArrowLeft') {
      const nextImageIndex = currentImage - 1;
      if (nextImageIndex < 0) {
        setCurrentImage(images.length - 1);
      } else {
        setCurrentImage(nextImageIndex);
      }
    }
    if (e.code === 'ArrowRight') {
      const nextImageIndex = currentImage + 1;
      if (nextImageIndex > images.length - 1) {
        setCurrentImage(0);
      } else {
        setCurrentImage(nextImageIndex);
      }
    }
  };

  useEffect(() => {
    if (showImagesModal) {
      document.addEventListener('keydown', keyDown);
    }
    return () => {
      if (showImagesModal) {
        document.removeEventListener('keydown', keyDown);
      }
    };
  });

  const handlePrevImage = () => {
    if (currentImage === 0) {
      setCurrentImage(images.length - 1);
    } else {
      setCurrentImage(currentImage - 1);
    }
  };
  const handleNextImage = () => {
    setCurrentImage((currentImage + 1) % images.length);
  };

  return (
    <>
      <Transition appear show={showImagesModal} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto"
          onClose={closeModal}
        >
          <div className="fixed inset-0 bg-slate-50" aria-hidden="true" />

          <div className="min-h-screen text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-150"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0" aria-hidden="true" />
            </Transition.Child>

            {/* This element is to trick the browser into centering the modal contents. */}
            <span
              className="hidden md:inline-block h-32 md:h-screen align-top sm:align-middle"
              aria-hidden="true"
            >
              &#8203;
            </span>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-150"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="inline-flex w-full h-auto flex-col justify-center items-center transition-all transform relative">
                <button
                  className="absolute flex flex-col justify-center items-center rounded-full top-3 right-3 z-50"
                  onClick={closeModal}
                >
                  <XCircleIcon className="border-none fill-slate-600 hover:stroke-white  hover:fill-iqPurple h-8 w-8" />
                </button>
                <div className="mt-32 md:mt-16 md:p-2 w-full h-full  flex flex-col items-center justify-center">
                  {/* IMAGE */}
                  <ImageWindow currentImage={currentImage} images={images} />
                  {/* CONTROLS */}
                  <div className="relative bg-slate-50 rounded-xl max-w-2xl mt-10 bottom-0 md:px-0 w-full h-20 flex justify-between items-center">
                    <PrevIcon
                      onClick={handlePrevImage}
                      // RELATIVE CONTAINER
                      className={clsx(
                        {
                          'opacity-100': images.length > 1,
                          'opacity-20 pointer-events-none cursor-default':
                            images.length <= 1,
                        },
                        'text-iqGradientColor mx-3 h-10 w-10 p-1 cursor-pointer hover:bg-slate-100 rounded-full transition-colors duration-75 shrink-0',
                      )}
                    />
                    <div className="w-full h-full flex items-center overflow-hidden relative">
                      {images.map((image, index) => (
                        <div
                          style={{
                            transform: `translateX(calc(-50% + ${
                              (index - currentImage) * 72
                            }px))`,
                            left: `50%`,
                          }}
                          onClick={() => setCurrentImage(index)}
                          className={clsx(
                            {
                              'border-iqGradientColor': index === currentImage,
                              'border-transparent': index !== currentImage,
                            },
                            'w-16 h-16 shrink-0 cursor-pointer absolute rounded-md overflow-hidden border-2 duration-300 transition-transform',
                          )}
                          key={`modal-carousel-image-${image.path}-${index}`}
                        >
                          <div className="relative shrink-0 w-full h-full">
                            <Image
                              src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${image.path}`}
                              layout="fill"
                              objectFit="cover"
                              alt={`Photo ${image.id}`}
                              blurDataURL={fallbackBase64Img}
                              placeholder="blur"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <NextIcon
                      onClick={handleNextImage}
                      className={clsx(
                        {
                          'opacity-100': images.length > 1,
                          'opacity-20 pointer-events-none cursor-default':
                            images.length <= 1,
                        },
                        'text-iqGradientColor mx-3 h-10 w-10 p-1 cursor-pointer hover:bg-slate-100 rounded-full transition-colors duration-75 shrink-0',
                      )}
                    />
                  </div>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};
