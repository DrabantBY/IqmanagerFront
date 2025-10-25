import type { ReactNode } from 'react';

import { memo } from 'react';

import { useDialogState } from '@common/hooks';

import CloseSvg from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

type DialogModalShelProps = {
  title: string;
  openButton: (fh: () => void) => ReactNode;
  children: (fh: () => void) => ReactNode;
};

export const DialogModalShell = memo(
  ({ openButton, children, title }: DialogModalShelProps) => {
    const { dialogRef, state, show, hide } = useDialogState();

    return (
      <>
        {openButton(show)}
        {!state ? null : (
          <dialog ref={dialogRef} className={styles.dialogShell}>
            <h2 className={styles.dialogTitle}>
              {title}
              <button type="button" onClick={hide}>
                <CloseSvg />
              </button>
            </h2>
            {children(hide)}
          </dialog>
        )}
      </>
    );
  },
);
