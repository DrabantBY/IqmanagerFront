import { Dialog, Transition } from '@headlessui/react';
import { VideoType } from '../../store/Posts/postByIdSlice';
import { Dispatch, Fragment, SetStateAction, useState } from 'react';
import { XCircleIcon } from '@heroicons/react/solid';
import AspectImage from '../UI/Images/AspectImage';
interface Props {
  data: VideoType;
  showVideoModal: boolean;
  setShowVideoModal: Dispatch<SetStateAction<boolean>>;
}

const VideoModal = ({data, showVideoModal, setShowVideoModal }: Props) => {
  const [videoError, setVideoError] = useState(false);
  const closeModal = () => {
    setShowVideoModal(false);
  };
  
  const getEmbedUrl = (url: string) => {
    try {
      const youtubeMatch = url.match(
        /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
      );
      if (youtubeMatch && youtubeMatch[1]) {
        return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
      }
  
      const rutubeMatch = url.match(/rutube\.ru\/video\/([^/]+)/);
      if (rutubeMatch && rutubeMatch[1]) {
        return `https://rutube.ru/play/embed/${rutubeMatch[1]}`;
      }
  
      return null;
    } catch (error) {
      console.error("Invalid video URL:", url, error);
      return null;
    }
  };

  const embedUrl = getEmbedUrl(data.path);

  return (
    <>
      <Transition appear show={showVideoModal} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto "
          onClose={closeModal}
        >
          <Dialog.Overlay className="fixed inset-0 bg-black/80" />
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
              <Dialog.Overlay className="fixed inset-0" />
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
              <div className="fixed inset-0 flex items-center justify-center transition-all transform">
                <div className="relative inline-flex flex-col w-full max-w-[720px] p-4 bg-black md:bg-transparent rounded-lg">
                  <button
                    className="absolute top-3 right-3 z-50 flex items-center justify-center rounded-full"
                    onClick={closeModal}
                  >
                    <XCircleIcon className="h-8 w-8 fill-slate-200 hover:fill-slate-300" />
                  </button>
                  <AspectImage heightAspect={3} widthAspect={4}>
                    {!videoError && embedUrl ? (
                      <iframe
                        className="w-full h-full rounded-md"
                        src={embedUrl}
                        title="Video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        onError={() => setVideoError(true)}
                      ></iframe>
                    ) : (
                      <div className="flex items-center justify-center w-full h-full bg-gray-800 text-white p-5">
                        Видео недоступно
                      </div>
                    )}
                  </AspectImage>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default VideoModal;
