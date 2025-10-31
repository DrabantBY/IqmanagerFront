import { useEffect, useRef } from 'react';

import { useLoadingState } from '@common/hooks';

import { Spinner } from '@common/ui';

import styles from './styles.module.scss';

export const Loader = () => {
  const ref = useRef<HTMLDialogElement | null>(null);
  const loading = useLoadingState();

  useEffect(() => {
    if (!loading || !ref.current) return;
    ref.current?.showModal();
  }, [loading, ref]);

  return !loading ? null : (
    <dialog ref={ref} className={styles.loader}>
      <Spinner />
    </dialog>
  );
};
