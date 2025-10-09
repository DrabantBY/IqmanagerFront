import { useState, useEffect, useRef, useCallback } from 'react';

export const useDialogState = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [state, setState] = useState<boolean>(false);

  useEffect(() => {
    if (!dialogRef.current || !state) return;
    dialogRef.current.showModal();
  }, [state, dialogRef]);

  const hide = useCallback(() => setState(false), []);
  const show = useCallback(() => setState(true), []);

  return { dialogRef, state, hide, show };
};
