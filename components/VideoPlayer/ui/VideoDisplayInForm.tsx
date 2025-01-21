import React, { useState } from 'react';
import CloseIcon from '@heroicons/react/solid/XCircleIcon';
import { VideoType } from '../../../store/Posts/postByIdSlice';
import { Input } from '../../UI/Input/Input';
import VideosCarousel from '../../PAGES/SinglePost/Components/Media/VideosCarousel';
import VideoModal from '../../ImagesModal/VideoModal';
import Button from '../../UI/Buttons/Button';
import VideoList from './components/VideoList';

interface VideosDisplayInFormProps {
  videos: VideoType[];
  onDeleteVideoLink: (id: number) => void;
  onChangeVideoLink: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void;
  onAddVideoLink: () => void;
  onDeleteVideo?: (key: string, id: number) => void;
  onPreviewChange: (data: {videoId: number, preview: File}) => void;
  onPreviewRemove: (videoId: number) => void;
}

const VideosDisplayInForm = ({
  videos,
  onDeleteVideoLink,
  onChangeVideoLink,
  onAddVideoLink,
  onDeleteVideo,
  onPreviewChange,
  onPreviewRemove
}: VideosDisplayInFormProps) => {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoType | null>(null);

  const isExternalVideo = (path: string) =>
    path.includes('youtube.com') || path.includes("youtu.be") || path.includes('rutube.ru');

  const externalVideos = videos.filter(
    (video) =>
      typeof video.path === 'string' &&
      (isExternalVideo(video.path) || video.path.trim() === '')
  );

  const internalVideos = videos.filter(
    (video) =>
      typeof video.path === 'string' &&
      !isExternalVideo(video.path) &&
      video.path.trim() !== ''
  );

  return (
    <div className='flex flex-col gap-3 w-full'>

      <h3 className="boldText my-6">Загруженные видео</h3>
      {internalVideos.length > 0 ? (
        <VideoList 
          videos={internalVideos} 
          onDeleteVideo={onDeleteVideo} 
          onPreviewChange={onPreviewChange}
          onPreviewRemove={onPreviewRemove}
        />
        // <VideosCarousel
        //   videos={internalVideos}
        //   setSelectedVideo={(video) => {
        //     setSelectedVideo(video);
        //     setShowVideoModal(true);
        //   }}
        //   setShowVideoModal={setShowVideoModal}
        //   showVideoModal={showVideoModal}
        //   selectedVideo={selectedVideo}
        //   isEditable={true}
        //   onDeleteVideo={onDeleteVideo}
        // />
      ) : (
        <p className="text-iqDarkGray">Видео не загружены</p>
      )}

      <h3 className="boldText my-6">Ссылки на видео</h3>
      {externalVideos.length > 0 ? (
        externalVideos.map((video, index) => (
          <div key={video.id} className="w-full flex gap-x-2 items-start">
            <Input
              placeholder="Ссылка на видео на Youtube или Rutube"
              name={`videos-${index}`}
              label="Ссылка на видео"
              value={video.path}
              required={false}
              onChange={(e) => onChangeVideoLink(e, index)}
            />
            <CloseIcon
              width={18}
              height={18}
              className="text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px]"
              onClick={() => onDeleteVideoLink(video.id)}
            />
          </div>
        ))
      ) : (
        <p className="text-iqDarkGray">Ссылки на видео не добавлены</p>
      )}

      <Button
        type="button"
        style="FANCY"
        onClick={onAddVideoLink}
        title="Добавить ссылку на видео"
        className="self-end mb-4"
      />

      {selectedVideo && (
        <VideoModal
          data={selectedVideo}
          showVideoModal={showVideoModal}
          setShowVideoModal={setShowVideoModal}
        />
      )}
    </div>
  );
};

export default VideosDisplayInForm;
