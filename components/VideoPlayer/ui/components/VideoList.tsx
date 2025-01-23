import React, { useState } from 'react';
import { IconButton, Tooltip } from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import CloseIcon from '@mui/icons-material/Close';
import UploadIcon from '@mui/icons-material/Upload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { VideoType } from '../../../../store/Posts/postByIdSlice';
import VideoModal from '../../../ImagesModal/VideoModal';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';
import fallbackBase64Img from '../../../../utils/fallbackBase64Img';
import UndoIcon from '@mui/icons-material/Undo';

interface VideoListProps {
  videos: VideoType[];
  onDeleteVideo: (key: string, id: number) => void;
  onPreviewChange: (data: { videoId: number; preview: File }) => void;
  onPreviewRemove: (videoId: number) => void;
}

const VideoList = ({
  videos,
  onDeleteVideo,
  onPreviewChange,
  onPreviewRemove,
}: VideoListProps) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoType | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [updatedPreviews, setUpdatedPreviews] = useState<Record<number, boolean>>({});

  const handlePreviewChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    videoId: number
  ) => {
    const file = e.target.files?.[0];
    setUpdatedPreviews((prev) => ({
      ...prev,
      [videoId]: true,
    }));
    if (file) {
      onPreviewChange({ videoId, preview: file });
    }
  };

  const handlePreviewRemove = (videoId: number) => {
    onPreviewRemove(videoId);
    setUpdatedPreviews((prev) => ({
      ...prev,
      [videoId]: false,
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      {videos.map((video) => (
        <div
          key={video.id}
          className="flex items-center justify-between bg-iqBg p-2 rounded-[10px]"
        >
          <div className="flex items-center gap-2">
            <div
              className="relative w-20 h-16 cursor-pointer"
              onClick={() => {
                setSelectedVideo(video);
                setShowVideoModal(true);
              }}
            >
              <img
                src={
                  video?.preview?.previewKey
                    ? `${CLIENT_SERVER_BASE}/api/downloadImage?key=${video.preview.previewKey}`
                    : fallbackBase64Img
                }
                alt="Video Preview"
                className="w-full h-full object-cover rounded-md"
              />
              <PlayCircleIcon
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-opacity-90 text-3xl"
              />
            </div>
            {/* <span className="text-sm">{'Видео'}</span> */}
          </div>
          <div className="flex items-center gap-2">
            <Tooltip title="Загрузить обложку для видео">
              <IconButton component="label" size="small">
                <UploadIcon />
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handlePreviewChange(e, video.id)}
                />
              </IconButton>
            </Tooltip>
            {updatedPreviews[video.id] && (
              <>
                <Tooltip title="Обложка успешно добавлена">
                  <CheckCircleIcon className="text-green-500" />
                </Tooltip>
                <Tooltip title="Удалить обложку">
                  <IconButton
                    size="small"
                    onClick={() => handlePreviewRemove(video.id)}
                  >
                    <UndoIcon />
                  </IconButton>
                </Tooltip>
              </>
            )}
            <Tooltip title="Удалить видео">
              <IconButton
                size="small"
                onClick={() => onDeleteVideo(video.path, video.id)}
              >
                <CloseIcon />
              </IconButton>
            </Tooltip>
          </div>
        </div>
      ))}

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

export default VideoList;
