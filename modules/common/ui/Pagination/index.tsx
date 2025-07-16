import Link from 'next/link';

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
      {Array.from({ length }, (_, i) => (
        <li
          className={
            Number(query.p ?? '0') === i
              ? styles.paginationItemActive
              : styles.paginationItem
          }
          key={i}
        >
          <Link href={{ pathname, query: { ...query, p: i } }}> {i + 1}</Link>
        </li>
      ))}
    </ul>
  );
};
