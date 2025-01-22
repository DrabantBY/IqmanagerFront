import React, { useRef, useEffect, useState } from 'react';

interface VideoDisplayProps {
  src: string;
  isPlaying: boolean;
  onPlayPause: () => void;
  onTimeUpdate: (time: number) => void;
  onLoadedMetadata: (duration: number) => void;
}

export default function VideoDisplay({
  src,
  isPlaying,
  onPlayPause,
  onTimeUpdate,
  onLoadedMetadata,
}: VideoDisplayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (videoRef.current && !isError) {
      isPlaying ? videoRef.current.play() : videoRef.current.pause();
    }
  }, [isPlaying, isError]);

  useEffect(() => {
    const handleTimeUpdate = () => {
      if (videoRef.current) {
        onTimeUpdate(videoRef.current.currentTime);
      }
    };

    const videoElement = videoRef.current;
    videoElement?.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      videoElement?.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [onTimeUpdate]);

  const handleError = () => {
    setIsError(true);
  };

  return (
    <div className="w-full h-auto">
      {isError ? (
        <div className="flex items-center justify-center w-full h-full bg-slate-300 text-red-500 text-lg">
          Видео недоступно
        </div>
      ) : (
        <video
          controls
          controlsList="nodownload"
          ref={videoRef}
          src={src}
          onClick={onPlayPause}
          onLoadedMetadata={(e) => onLoadedMetadata(e.currentTarget.duration)}
          onError={handleError}
          className="w-full h-auto"
        />
      )}
    </div>
  );
}
