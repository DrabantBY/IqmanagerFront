import type { ReactNode } from 'react';

import { createContext, useState, useSyncExternalStore } from 'react';

import { MOBILE_SIZE } from '@common/const';

type ScreenSizeProviderProps = {
  children: ReactNode;
};

export const ScreenSizeContext = createContext(false);

export const ScreenSizeProvider = ({ children }: ScreenSizeProviderProps) => {
  const [mobile, setMobile] = useState(false);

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

  const value = useSyncExternalStore(
    subscribe,
    getClientSideSnapshot,
    getServerSideSnapshot,
  );

  return <ScreenSizeContext value={value}>{children}</ScreenSizeContext>;
};
