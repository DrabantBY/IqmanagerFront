import type { OrderType } from '@orders/types';
import type { ORDER_STATUS_ENUM } from '@orders/enums';

import { memo } from 'react';

import Link from 'next/link';

import { Picture } from '@common/ui';
import { formatTimestamp, formatIntlSuffix } from '@common/utils';

import { ORDER_STATUS_WAIT, ORDER_STATUS_KEYS } from '@orders/enums';
import { OrderClock, OrderControls } from '@orders/components';

import { FavoriteBtn } from '@favorites/components';

import CloseIcon from 'public/assets/svg/close.svg';

import styles from './styles.module.scss';

type OrderCardProps = {
  order: OrderType.Data;
  deleteOrder: (id: string | number) => void;
  upsertOrder: (id: string | number, status: ORDER_STATUS_ENUM) => void;
};

export const OrderCard = memo(({ order, deleteOrder }: OrderCardProps) => {
  const isWaiting = ORDER_STATUS_WAIT.has(order.status);

  return (
    <li className={styles.orderShell}>
      <div className={styles.orderBody}>
        <Link href={`/post/${order.id_post}`}>
          <Picture
            classFigure={styles.orderFigure}
            classImage={styles.orderImage}
            src={order.image}
          />
        </Link>

        <div className={styles.orderHeader}>
          <h3 className={styles.orderTitle}>{order.name}</h3>
          <hr />
          <p className={styles.orderId}>
            Заказ: {order.id}
            <span>
              <FavoriteBtn postId={order.id_post} />

              <button
                className={styles.orderDeleteAction}
                type="button"
                onClick={() => deleteOrder(order.id)}
              >
                <CloseIcon width={20} height={20} />
              </button>
            </span>
          </p>
          <hr />
          <p className={styles.orderStatus}>
            {ORDER_STATUS_KEYS[order.status]}

            {!isWaiting ? null : (
              <OrderClock
                orderId={order.id}
                status={order.status}
                date={order.dateReject * 1000}
                callback={deleteOrder}
              />
            )}
          </p>
        </div>
      </div>

      <ul className={styles.orderDataList}>
        {!order.address ? null : (
          <li className={styles.orderDataItem}>
            Адрес мероприятия:
            <hr />
            <span>{order.address}</span>
          </li>
        )}

        {/*<li className={styles.orderDataItem}>*/}
        {/*  Адрес исполнителя:*/}
        {/*  <hr />*/}
        {/*  <span>{order.address_post}</span>*/}
        {/*</li>*/}

        {/*<li className={styles.orderDataItem}>*/}
        {/*  Количество:*/}
        {/*  <hr />*/}
        {/*  <span>{order.quantity}</span>*/}
        {/*</li>*/}

        {/*<li className={styles.orderDataItem}>*/}
        {/*  Человек:*/}
        {/*  <hr />*/}
        {/*  <span>{order.people}</span>*/}
        {/*</li>*/}

        <li className={styles.orderDataItem}>
          Начало:
          <hr />
          <span>{formatTimestamp(order.dateEvent * 1000)}</span>
        </li>

        <li className={styles.orderDataItem}>
          Окончание:
          <hr />
          <span>{formatTimestamp(order.dateEndEvent * 1000)}</span>
        </li>

        <li className={styles.orderDataItem}>
          Длительность:
          <hr />
          <span>
            {formatIntlSuffix(Math.trunc(order.duration), 'hour')}{' '}
            {formatIntlSuffix((order.duration % 1) * 60, 'minute')}
          </span>
        </li>

        <li className={styles.orderDataItem}>
          Стоимость:
          <hr />
          <span>
            {order.price} {order.currency}
          </span>
        </li>

        <li className={styles.orderDataItem}>
          Доставка:
          <hr />
          <span>
            {order.priceDelivery} {order.currency}
          </span>
        </li>
        {order.extra.length === 0 ? null : (
          <li className={styles.orderDataItem}>
            {order.extra[0].title}:
            <hr />
            <span>
              {order.extra[0].ratesAndServices[0]?.name} -{' '}
              {order.extra[0].ratesAndServices[0]?.price} {order.currency}
            </span>
          </li>
        )}

        <li className={styles.orderDataItem}>
          Итого к оплате:
          <hr />
          <span>
            {order.leftToPay} {order.currency}
          </span>
        </li>
      </ul>

      <OrderControls
        orderId={order.id}
        status={order.status}
        price={order.leftToPay}
      />
    </li>
  );
});
