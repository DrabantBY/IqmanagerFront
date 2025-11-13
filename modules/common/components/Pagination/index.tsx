import Link from 'next/link';

import ArrowPrev from 'public/assets/svg/prev.svg';
import ArrowNext from 'public/assets/svg/next.svg';

import styles from './styles.module.scss';

type PaginationProps = {
  pathname: string;
  length: number;
  query: Record<string, string | string[] | undefined>;
};

export const Pagination = ({ pathname, length, query }: PaginationProps) => {
  return (
    <ul className={styles.paginationList}>
      <li className={styles.paginationItemArrow}>
        <Link
          href={{
            pathname,
            query: { ...query, page: (Number(query.page) || 2) - 1 },
          }}
          scroll={false}
        >
          <ArrowPrev />
        </Link>
      </li>
      {Array.from({ length }, (_, i) => (
        <li
          className={
            (Number(query.page) || 1) === i + 1
              ? styles.paginationItemActive
              : styles.paginationItem
          }
          key={i}
        >
          <Link
            href={{ pathname, query: { ...query, page: i + 1 } }}
            scroll={false}
          >
            {i + 1}
          </Link>
        </li>
      ))}

      <li className={styles.paginationItemArrow}>
        <Link
          href={{
            pathname,
            query: { ...query, page: (Number(query.page) || 1) + 1 },
          }}
          scroll={false}
        >
          <ArrowNext />
        </Link>
      </li>
    </ul>
  );
};
