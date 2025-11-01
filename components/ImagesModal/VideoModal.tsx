import { Dialog, Transition } from '@headlessui/react';
import { VideoType } from '../../store/Posts/postByIdSlice';
import { Dispatch, Fragment, SetStateAction, useState } from 'react';
import XCircleIcon from 'public/assets/svg/close.svg';
import AspectImage from '../UI/Images/AspectImage';
import VideoPlayer from '../VideoPlayer/ui/VideoPlayer';
interface Props {
  data: VideoType;
  showVideoModal: boolean;
  setShowVideoModal: Dispatch<SetStateAction<boolean>>;
}

const VideoModal = ({ data, showVideoModal, setShowVideoModal }: Props) => {
  const [videoError, setVideoError] = useState(false);
  const [customVideo, setCustomVideo] = useState<VideoType | null>(null);
  const closeModal = () => {
    setShowVideoModal(false);
  };

  const getEmbedUrl = (url: string) => {
    try {
      const youtubeMatch = url.match(
        /(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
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
      console.error('Invalid video URL:', url, error);
      return null;
    }
  };

  const embedUrl = getEmbedUrl(data.path);

  return (
    <>
      <Transition appear show={showVideoModal} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center"
          onClose={closeModal}
        >
          <div className="fixed inset-0 bg-black/80" aria-hidden="true" />
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-150"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-100"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="flex flex-col w-full max-w-[720px] p-4 bg-black md:bg-transparent rounded-lg">
              <div className="relative w-full" style={{ paddingBottom: '75%' }}>
                <div className="absolute top-[5%] left-0 w-full h-[90%] flex items-center justify-center">
                  <button
                    className="absolute top-2 right-2 z-50 flex items-center justify-center rounded-full bg-black/50 p-1 hover:bg-black/70"
                    onClick={closeModal}
                  >
                    <XCircleIcon className="h-6 w-6 fill-slate-200 hover:fill-slate-300" />
                  </button>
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
                  ) : data.path ? (
                    <VideoPlayer videoKey={data.path} />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full bg-gray-800 text-white p-5">
                      Видео недоступно
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
};

export default VideoModal;
