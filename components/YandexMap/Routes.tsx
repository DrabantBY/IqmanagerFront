import { useEffect } from 'react';

interface Route {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ymaps: any;
  mode: string;
  addresses: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addRoute: (ymaps: any, addresses: string[]) => void;
}

export const Routes = ({ ymaps, mode, addresses, addRoute }: Route) => {
  useEffect(() => {
    if (ymaps && mode === 'ROUTE' && addresses.length > 1) {
      addRoute(ymaps, addresses);
    }
  }, [ymaps, mode, addresses, addRoute]);

  useEffect(() => {
    if (addresses.length <= 0) {
      return;
    }
  }, [addresses]);

  return null;
};
