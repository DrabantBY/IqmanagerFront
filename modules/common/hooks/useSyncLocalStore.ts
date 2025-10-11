import { useCallback, useSyncExternalStore } from 'react';

export const useSyncLocalStore = <T extends object>(localKey: string) => {
  const getClientSideSnapshot = () => {
    const value = localStorage.getItem(localKey);
    return value ? (JSON.parse(value) as T) : null;
  };

  const getServerSideSnapshot = () => null;

  const subscribe = (callback: () => void) => {
    const onStorage = ({ key }: StorageEvent) => {
      if (key !== localKey) return;
      callback();
    };

    window.addEventListener('storage', onStorage);

    return () => window.removeEventListener('storage', onStorage);
  };

  const setLocalStoreValue = useCallback(
    (value: T) => {
      localStorage.setItem(localKey, JSON.stringify(value));
    },
    [localKey],
  );

  const localStoreValue = useSyncExternalStore(
    subscribe,
    getClientSideSnapshot,
    getServerSideSnapshot,
  );

  return { localStoreValue, setLocalStoreValue };
};
