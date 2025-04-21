// import { useState, useEffect } from 'react';

// export const useVideoLoader = (videoKey: string, baseUrl: string) => {
//   const [videoUrl, setVideoUrl] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const fetchVideo = async (key: string) => {
//     try {
//       const response = await fetch(`${baseUrl}/api/video?key=${key}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         credentials: 'include',
//       });

//       if (!response.ok) {
//         throw new Error(`Ошибка загрузки видео: ${response.status}`);
//       }

//       const blob = await response.blob();
//       return URL.createObjectURL(blob);
//     } catch (e) {
//       console.error(e);
//       setError('Не удалось загрузить видео');
//       return null;
//     }
//   };

//   useEffect(() => {
//     const loadVideo = async () => {
//       setIsLoading(true);
//       const url = await fetchVideo(videoKey);
//       setVideoUrl(url);
//       setIsLoading(false);
//     };

//     loadVideo();
//   }, [videoKey]);

//   return { videoUrl, isLoading, error };
// };

// export default useVideoLoader;

export {};
