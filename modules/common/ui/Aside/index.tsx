import type { ReactNode } from 'react';

import styles from './styles.module.scss';

type AsideProps = {
  children: ReactNode;
  title?: string;
};

export const Aside = ({ children, title }: AsideProps) => {
  return (
    <aside className={styles.aside}>
      {!title ? null : <h2 className={styles.asideTitle}>{title}</h2>}
      <div className={styles.asideContainer}>{children}</div>
    </aside>
  );
};
