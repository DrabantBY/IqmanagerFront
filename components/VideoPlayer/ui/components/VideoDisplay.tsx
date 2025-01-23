import React, { useRef, useState, useEffect } from 'react';
import { LoaderSmall } from '../../../UI/Loaders/LoaderSmall';


interface VideoDisplayProps {
  src: string;
}

export default function VideoDisplay({ src }: VideoDisplayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleError = () => {
      setIsError(true);
      setIsLoading(false);
    };

    if (videoElement) {
      videoElement.addEventListener('canplay', handleCanPlay);
      videoElement.addEventListener('error', handleError);
    }

    return () => {
      if (videoElement) {
        videoElement.removeEventListener('canplay', handleCanPlay);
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
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
          <LoaderSmall />
        </div>
      )}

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
