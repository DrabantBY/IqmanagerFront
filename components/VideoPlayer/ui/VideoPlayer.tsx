import React from 'react';
import { useSelector } from 'react-redux';
import { CLIENT_SERVER_BASE, PERFORMER_SERVER_BASE } from '../../../consts/url';
import { AppState } from '../../../store/store';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import VideoDisplay from './components/VideoDisplay';

interface VideoPlayerProps {
  videoKey: string;
}

export default function VideoPlayer({ videoKey }: VideoPlayerProps) {
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const baseUrl = userRole === 'ROLE_PERFORMER' ? PERFORMER_SERVER_BASE : CLIENT_SERVER_BASE;
  const videoUrl = `${baseUrl}/api/video?key=${videoKey}`
  return (
    <div className="flex flex-col w-full h-full mx-auto">
      <VideoDisplay
        src={videoUrl}
      />
    </div>
  );
}