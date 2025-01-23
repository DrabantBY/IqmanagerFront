import React, { useRef, useState, useEffect } from 'react';

interface VideoDisplayProps {
  src: string;
}

export default function VideoDisplay({ src }: VideoDisplayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;

    const handleError = () => {
      setIsError(true);
    };

    if (videoElement) {
      videoElement.addEventListener('error', handleError);
    }

    return () => {
      if (videoElement) {
        videoElement.removeEventListener('error', handleError);
      }
    };
  }, []);

  if (isError) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-slate-700 text-slate-100 text-lg">
        Видео не может быть загружено
      </div>
    );
  }

  return (
    <div className="relative w-full h-auto">
      <video
        autoPlay
        ref={videoRef}
        src={src}
        crossOrigin="use-credentials"
        controls
        controlsList="nodownload"
        className="w-full h-auto"
      />
    </div>
  );
}
