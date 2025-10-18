import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { memo, Fragment } from 'react';

import Link from 'next/link';

import { Aside } from '@common/ui';

import { ORDER_STATUS_LIST, ORDER_STATUS_KEYS } from '@orders/enums';

import styles from './styles.module.scss';

type OrderFilterProps = {
  status?: ORDER_STATUS_ENUM;
};

export const OrderFilter = memo(({ status }: OrderFilterProps) => {
  return (
    <Aside>
      <ul className={styles.orderFilterList}>
        <hr />
        <li className={status ? styles.orderFilter : styles.orderFilterActive}>
          <Link href="/orders" scroll={false}>
            все статусы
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
    </Aside>
  );
});
