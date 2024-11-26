import { Dialog, Transition } from '@headlessui/react';
import { VideoType } from '../../store/Posts/postByIdSlice';
import { Dispatch, Fragment, SetStateAction } from 'react';
import { XCircleIcon } from '@heroicons/react/solid';
import AspectImage from '../UI/Images/AspectImage';
interface Props {
  data: VideoType;
  showVideoModal: boolean;
  setShowVideoModal: Dispatch<SetStateAction<boolean>>;
}

const VideoModal = ({data, showVideoModal, setShowVideoModal }: Props) => {
  const closeModal = () => {
    setShowVideoModal(false);
  };
  
  const getEmbedUrl = (url: string) => {
    if (url.includes("/embed/")) {
      return url;
    }
  
    const youtubeId = url.match(/[?&]v=([^&#]+)/)?.[1];
    if (youtubeId) {
      return `https://www.youtube.com/embed/${youtubeId}`;
    }
  
    const rutubeId = url.match(/rutube\.ru\/video\/([^/]+)/)?.[1];
    if (rutubeId) {
      return `https://rutube.ru/play/embed/${rutubeId}`;
    }
  
    return null;
  };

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
              <div className="inline-flex border-none w-screen md:translate-y-1/4 md:w-auto h-auto flex-col justify-start items-center transition-all transform relative">
                <button
                  className="absolute border-none flex flex-col justify-center items-center  rounded-full top-3 right-3 z-50"
                  onClick={closeModal}
                >
                  <XCircleIcon className="border-none fill-slate-200 hover:fill-slate-300 h-8 w-8" />
                </button>
                <div
                  onClick={closeModal}
                  className="flex items-center w-screen justify-center lg:max-w-[720px] md:p-12 lg:w-full md:w-auto h-screen md:h-auto bg-black md:bg-transparent md:rounded-xl"
                >
                  <AspectImage heightAspect={3} widthAspect={4}>
                    <iframe
                      className="w-full h-full  md:rounded-md overflow-hidden"
                      src={getEmbedUrl(data.path)}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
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
