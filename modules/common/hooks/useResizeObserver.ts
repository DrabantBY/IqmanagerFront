import { useEffect, useState } from 'react';

import { MOBILE_SIZE } from '@common/const';

export const useResizeObserver = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if(typeof window === 'undefined') return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        setIsMobile(target.clientWidth < MOBILE_SIZE);
      }
    });

    resizeObserver.observe(document.documentElement);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return isMobile;
};
