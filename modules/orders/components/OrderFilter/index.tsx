import Link from 'next/link';

import { memo, useCallback, useRef } from 'react';

import {
  ORDER_STATUS_ENUM,
  ORDER_STATUS_KEYS,
  ORDER_STATUS_LIST,
} from '@orders/enums';

import styles from './styles.module.scss';

type OrderFilterProps = {
  status?: ORDER_STATUS_ENUM;
};

export const OrderFilter = memo(({ status }: OrderFilterProps) => {
  const popoverRef = useRef<HTMLUListElement | null>(null);

  const hidePopover = useCallback(() => {
    popoverRef.current?.hidePopover();
  }, []);

  return (
    <>
      <button
        popoverTarget="order-popover"
        className={styles.orderPopoverTab}
        type="button"
      >
        {status ? ORDER_STATUS_KEYS[status] : 'все заказы'}
      </button>

      <ul
        ref={popoverRef}
        className={styles.orderPopoverList}
        id="order-popover"
        popover="auto"
        onClick={hidePopover}
      >
        {status ? (
          <li>
            <Link
              className={styles.orderPopoverLink}
              href="/orders"
              scroll={false}
            >
              все заказы
            </Link>
          </li>
        ) : null}

        {ORDER_STATUS_LIST.map((item) =>
          item === status ? null : (
            <li key={item}>
              <Link
                className={styles.orderPopoverLink}
                href={{
                  pathname: '/orders',
                  query: { filter: item, page: 1 },
                }}
                scroll={false}
              >
                {ORDER_STATUS_KEYS[item]}
              </Link>
            </li>
          ),
        )}
      </ul>
    </>
  );
});
