import type { MouseEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';

export const useOutsideClick = <T extends HTMLElement>() => {
  const [state, setState] = useState<boolean>(false);

  const hide = useCallback(() => {
    setState(false);
  }, []);

  const show = useCallback((e: MouseEvent<T>) => {
    e.stopPropagation();
    setState(true);
  }, []);

  useEffect(() => {
    document.body.addEventListener('click', hide);

    return () => {
      document.body.removeEventListener('click', hide);
    };
  }, [hide]);

  return { state, show, hide };
};
