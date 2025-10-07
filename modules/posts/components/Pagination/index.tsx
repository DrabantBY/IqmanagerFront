import Link from 'next/link';

import ArrowPrev from 'public/assets/svg/arrow-prev.svg';
import ArrowNext from 'public/assets/svg/arrow-next.svg';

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
          href={{
            pathname,
            query: { ...query, page: Number(query.page ?? 1) - 1 },
          }}
          scroll={false}
        >
          <ArrowPrev />
        </Link>
      </li>
      {Array.from({ length }, (_, i) => (
        <li
          className={
            Number(query.page ?? '0') === i
              ? styles.paginationItemActive
              : styles.paginationItem
          }
          key={i}
        >
          <Link
            href={{ pathname, query: { ...query, page: i } }}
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
            query: { ...query, page: Number(query.page ?? 0) + 1 },
          }}
          scroll={false}
        >
          <ArrowNext />
        </Link>
      </li>
    </ul>
  );
};
