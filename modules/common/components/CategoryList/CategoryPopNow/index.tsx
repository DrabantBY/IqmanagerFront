import { memo } from 'react';

import Link from 'next/link';

import styles from './styles.module.scss';

type CategoryPopNowProps = {
  hasActiveId: boolean;
  href: string;
  label: string;
};

export const CategoryPopNow = memo(
  ({ hasActiveId, href, label }: CategoryPopNowProps) => {
    return (
      <>
        <li className={hasActiveId ? styles.category : styles.categoryActive}>
          <Link href={href} scroll={false}>
            {label}
          </Link>
        </li>
        <hr />
      </>
    );
  },
);
