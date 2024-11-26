import { useCallback, useState } from 'react';

export const useModal = (
  initialState: boolean = false,
  onCloseCallback?: () => void,
): [() => void, { isOpen: boolean; onClose: () => void }] => {
  const [isOpen, setIsOpen] = useState(initialState);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const onClose = useCallback(() => {
    onCloseCallback?.();
    setIsOpen(false);
  }, [onCloseCallback]);

  return [openModal, { isOpen, onClose }];
};
