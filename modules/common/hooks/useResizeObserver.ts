import { useState, useSyncExternalStore } from 'react';

import { MOBILE_SIZE } from '@common/const';

export const useResizeObserver = () => {
  const [mobile, setMobile] = useState<boolean>(false);

  const getClientSideSnapshot = () => mobile;

  const getServerSideSnapshot = () => false;

  const subscribe = (callback: Function) => {
    const resizeObserver = new ResizeObserver((entries) => {
      if (entries[0]) {
        setMobile(entries[0].target.clientWidth < MOBILE_SIZE);
        callback();
      }
    });

    resizeObserver.observe(document.documentElement);

    return () => {
      resizeObserver.disconnect();
    };
  };

  return useSyncExternalStore(
    subscribe,
    getClientSideSnapshot,
    getServerSideSnapshot,
  );
};
