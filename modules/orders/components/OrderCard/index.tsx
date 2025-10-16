import type { OrderType } from '@orders/types';

import { memo } from 'react';

import { formatTimestamp, formatIntlSuffix } from '@common/utils';

import { Picture } from '@common/ui';
import styles from './styles.module.scss';

type OrderCardProps = {
  order: OrderType.Data;
};

export const OrderCard = memo(({ order }: OrderCardProps) => {
  return (
    <li className={styles.orderShell}>
      <div className={styles.orderBody}>
        <div>
          <Picture
            classFigure={styles.orderFigure}
            classImage={styles.orderImage}
            src={order.image}
          />
        </div>

        <div>
          <h3 className={styles.orderTitle}>{order.name}</h3>
          <p className={styles.orderId}>
            Заказ: {order.id} <span>status</span>
          </p>

          <ul className={styles.orderDataList}>
            {!order.address ? null : (
              <li className={styles.orderDataItem}>
                Адрес мероприятия:
                <hr />
                <span>{order.address}</span>
              </li>
            )}

            <li className={styles.orderDataItem}>
              Адрес исполнителя:
              <hr />
              <span>{order.address_post}</span>
            </li>

            <li className={styles.orderDataItem}>
              Количество:
              <hr />
              <span>{order.quantity}</span>
            </li>

            <li className={styles.orderDataItem}>
              Человек:
              <hr />
              <span>{order.people}</span>
            </li>

            <li className={styles.orderDataItem}>
              Начало:
              <hr />
              <span>{formatTimestamp(order.dateOrder * 1000)}</span>
            </li>

            <li className={styles.orderDataItem}>
              Окончание:
              <hr />
              <span>{formatTimestamp(order.dateEvent * 1000)}</span>
            </li>

            <li className={styles.orderDataItem}>
              Длительность:
              <hr />
              <span>{formatIntlSuffix(order.duration, 'hour')}</span>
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
                {order.price} {order.currency}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div></div>
    </li>
  );
});
