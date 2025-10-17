import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { memo, Fragment } from 'react';

import Link from 'next/link';

import { Aside } from '@common/ui';

import { ORDER_STATUS_LIST } from '@orders/enums';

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
          <Link href="/orders">все статусы</Link>
        </li>
        <hr />
        {ORDER_STATUS_LIST.map(({ label, value }) => (
          <Fragment key={value}>
            <li
              className={
                status === value ? styles.orderFilterActive : styles.orderFilter
              }
            >
              <Link
                href={{
                  pathname: '/orders',
                  query: { filter: value, page: 0 },
                }}
              >
                {label}
              </Link>
            </li>
            <hr />
          </Fragment>
        ))}
      </ul>
    </Aside>
  );
});
