import Link from 'next/link';

import { SORTING_DATA } from '@common/const';
import { SideMenuShell } from '@common/ui';

import ArrowUpSvg from 'public/assets/svg/long-arrow-up.svg';
import ArrowDownSvg from 'public/assets/svg/long-arrow-down.svg';
import SortingSvg from 'public/assets/svg/sorting.svg';

import styles from './styles.module.scss';

type SortingPropsType = {
  pathname: string;
  query: Record<string, string | string[] | undefined>;
  mobile?: boolean;
};

export const Sorting = ({
  pathname,
  query,
  mobile = false,
}: SortingPropsType) => {
  if (mobile) {
    return (
      <SideMenuShell
        title="Сортировка"
        openBtn={(openMenu) => (
          <button
            className={styles.menuOpenBtn}
            type="button"
            onClick={openMenu}
          >
            <SortingSvg width={30} height={20} />
          </button>
        )}
      >
        {(closeMenu) => (
          <ul className={styles.sortingList}>
            {SORTING_DATA.map(({ label, orderAsc, orderDesc }) => (
              <li
                key={label}
                className={styles.sortingItem}
                onClick={closeMenu}
              >
                <Link
                  href={{
                    pathname,
                    query: {
                      ...query,
                      order: query.order === orderAsc ? orderDesc : orderAsc,
                    },
                  }}
                  scroll={false}
                >
                  {label}
                  {query.order === orderAsc ? <ArrowDownSvg /> : <ArrowUpSvg />}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SideMenuShell>
    );
  }

  return (
    <ul className={styles.sortingList}>
      {SORTING_DATA.map(({ label, orderAsc, orderDesc }) => (
        <li key={label} className={styles.sortingItem}>
          <Link
            href={{
              pathname,
              query: {
                ...query,
                order: query.order === orderAsc ? orderDesc : orderAsc,
              },
            }}
            scroll={false}
          >
            {label}
            {query.order === orderAsc ? <ArrowDownSvg /> : <ArrowUpSvg />}
          </Link>
        </li>
      ))}
    </ul>
  );
};
