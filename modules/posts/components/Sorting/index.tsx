import Link from 'next/link';

import styles from './styles.module.scss';

type SortingPropsType = {
  pathname: string;
  query: Record<string, string | string[] | undefined>;
};

export const Sorting = ({ pathname, query }: SortingPropsType) => {
  return (
    <ul className={styles.sortingList}>
      <li className={styles.sortingItem}>
        <Link
          href={{
            pathname,
            query: {
              ...query,
              order: query.order === 'price,asc' ? 'price,desc' : 'price,asc',
            },
          }}
        >
          По цене {query.order === 'price,asc' ? '⇩' : '⇧'}
        </Link>
      </li>
      <li className={styles.sortingItem}>
        <Link
          href={{
            pathname,
            query: {
              ...query,
              order: query.order === 'star,asc' ? 'star,desc' : 'star,asc',
            },
          }}
        >
          По популярности {query.order === 'star,asc' ? '⇩' : '⇧'}
        </Link>
      </li>
    </ul>
  );
};
