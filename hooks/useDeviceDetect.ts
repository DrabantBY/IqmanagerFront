import { useEffect, useState } from 'react';
import { isServer } from '../utils/isServer';

export const useDeviceDetect = () => {
  if (isServer) {
    return;
  }
  // const [mediaQuery, setMediaQuery] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 749.98px)');
    const getIsMobile = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    // const handler = () => setIsMobile(getIsMobile);

    mediaQuery.addEventListener('change', getIsMobile);

    if (mediaQuery.matches) {
        setIsMobile(true);
      }

    return () => {
      mediaQuery.removeEventListener('change', getIsMobile);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return isMobile;
};
