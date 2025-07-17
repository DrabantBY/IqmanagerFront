import Link from 'next/link';

import ArrowPrev from 'public/assets/redesigned/categories/arrow-prev.svg';
import ArrowNext from 'public/assets/redesigned/categories/arrow-next.svg';

import styles from './styles.module.scss';

type PaginationPropsType = {
  pathname: string;
  length: number;
  query: Record<string, string | string[] | undefined>;
};

export const Pagination = ({
  pathname,
  length,
  query,
}: PaginationPropsType) => {
  return (
    <ul className={styles.paginationList}>
      <li className={styles.paginationItemArrow}>
        <Link
          href={{ pathname, query: { ...query, p: Number(query.p ?? 1) - 1 } }}
        >
          <ArrowPrev />
        </Link>
      </li>
      {Array.from({ length }, (_, i) => (
        <li
          className={
            Number(query.p ?? '0') === i
              ? styles.paginationItemActive
              : styles.paginationItem
          }
          key={i}
        >
          <Link href={{ pathname, query: { ...query, p: i } }}>{i + 1}</Link>
        </li>
      ))}

      <li className={styles.paginationItemArrow}>
        <Link
          href={{
            pathname,
            query: { ...query, p: Number(query.p ?? 0) + 1 },
          }}
        >
          <ArrowNext />
        </Link>
      </li>
    </ul>
  );
};
