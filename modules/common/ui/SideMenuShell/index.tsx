import type { ReactNode } from 'react';

import { useRef } from 'react';

import CloseSvg from 'public/assets/redesigned/categories/close.svg';

import styles from './styles.module.scss';

type SideMenuPropsType = {
  children;
  openBtn: (value: () => void) => ReactNode;
  title: string;
  closeBtn?: (value: () => void) => ReactNode;
};

export const SideMenuShell = ({
  children,
  title,
  openBtn,
  closeBtn,
}: SideMenuPropsType) => {
  const dialogRef = useRef<null | HTMLDialogElement>(null);

  const openMenu = () => {
    dialogRef.current?.showModal();
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      {openBtn(openMenu)}

      <dialog className={styles.menuDialog} ref={dialogRef} onClick={closeMenu}>
        <div className={styles.menuDialogContent}>
          <div className={styles.menuDialogTitle}>
            <h2>{title}</h2>
            <button
              className={styles.menuDialogClose}
              type="button"
              onClick={closeMenu}
            >
              <CloseSvg />
            </button>
          </div>

          {children}
          {!closeBtn ? null : closeBtn(closeMenu)}
        </div>
      </dialog>
    </>
  );
};
