import React, { useRef, useEffect } from 'react';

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

  useEffect(() => {
    if (videoRef.current) {
      isPlaying ? videoRef.current.play() : videoRef.current.pause();
    }
  }, [isPlaying]);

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

  return (
    <video
      controls
      controlsList="nodownload"
      ref={videoRef}
      src={src}
      onClick={onPlayPause}
      onLoadedMetadata={(e) => onLoadedMetadata(e.currentTarget.duration)}
      className="w-full h-auto"
    />
  );
}
