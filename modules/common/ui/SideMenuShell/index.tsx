import type { ReactNode } from 'react';

import { useRef } from 'react';

import CloseSvg from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

type SideMenuPropsType = {
  children: (value: () => void) => ReactNode;
  openBtn: (value: () => void) => ReactNode;
  title: string;
  stopPropagation?: boolean;
};

export const SideMenuShell = ({
  children,
  title,
  openBtn,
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

      <dialog className={styles.sideDialogShell} ref={dialogRef}>
        <h2 className={styles.sideDialogTitle}>
          {title}
          <button type="button" onClick={closeMenu}>
            <CloseSvg />
          </button>
        </h2>
        {children(closeMenu)}
      </dialog>
    </>
  );
};
