import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { memo, Fragment } from 'react';

import Link from 'next/link';

import { ORDER_STATUS_LIST, ORDER_STATUS_KEYS } from '@orders/enums';

import styles from './styles.module.scss';

type FilterListProps = {
  status?: ORDER_STATUS_ENUM;
  callback?: () => void;
};

export const FilterList = memo(({ status, callback }: FilterListProps) => {
  return (
    <ul className={styles.orderFilterList} onClick={callback}>
      <hr />
      <li className={status ? styles.orderFilter : styles.orderFilterActive}>
        <Link href="/orders" scroll={false}>
          все заказы
        </Link>
      </li>
      <hr />
      {ORDER_STATUS_LIST.map((item) => (
        <Fragment key={item}>
          <li
            className={
              status === item ? styles.orderFilterActive : styles.orderFilter
            }
          >
            <Link
              href={{
                pathname: '/orders',
                query: { filter: item, page: 0 },
              }}
              scroll={false}
            >
              {ORDER_STATUS_KEYS[item]}
            </Link>
          </li>
          <hr />
        </Fragment>
      ))}
    </ul>
  );
});
