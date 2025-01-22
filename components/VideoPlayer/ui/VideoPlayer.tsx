import React from 'react';
import { useSelector } from 'react-redux';
import { CLIENT_SERVER_BASE, PERFORMER_SERVER_BASE } from '../../../consts/url';
import { AppState } from '../../../store/store';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import useVideoLoader from '../model/useVideoLoader';
import VideoDisplay from './components/VideoDisplay';
import { useVideoPlayer, VideoPlayerProvider } from './VideoPlayerContext';

interface VideoPlayerProps {
  videoKey: string;
}

function VideoPlayerInner({ videoKey }: VideoPlayerProps) {
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const baseUrl = userRole === 'ROLE_PERFORMER' ? PERFORMER_SERVER_BASE : CLIENT_SERVER_BASE;
  const { videoUrl, isLoading, error } = useVideoLoader(videoKey, baseUrl);

  const { isPlaying, setIsPlaying, currentTime, setCurrentTime, duration, setDuration } =
    useVideoPlayer();

  if (isLoading) return <LoaderSmall />;
  if (error) return <div className="flex items-center justify-center w-full h-full bg-slate-700 text-slate-100 text-lg">{error}</div>;

  return (
    <div className="flex flex-col w-full h-full mx-auto">
      <VideoDisplay
        src={videoUrl}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onTimeUpdate={(time) => setCurrentTime(time)}
        onLoadedMetadata={(dur) => setDuration(dur)}
      />
    </div>
  );
}


export default function VideoPlayer({ videoKey }: VideoPlayerProps) {
  return (
    <VideoPlayerProvider>
      <VideoPlayerInner videoKey={videoKey} />
    </VideoPlayerProvider>
  );
}
