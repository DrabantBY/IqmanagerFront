import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { ORDER_STATUS_ENUM } from '@orders/enums';

import Head from 'next/head';

import { DEFAULT_QUANTITY } from '@common/const';
import { Pagination } from '@common/components';

import { OrderCard, OrderFilter } from '@orders/components';
import { useOrderState } from '@orders/hooks';

import styles from './page.module.scss';

type OrdersPageProps = {
  query: Record<string, string | string[] | undefined>;
};

export const getServerSideProps = (async ({ query }) => {
  return {
    props: {
      query,
    },
  };
}) satisfies GetServerSideProps<OrdersPageProps>;

const OrdersPage = ({
  query,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { orders, ...callbacks } = useOrderState(query);

  return (
    <>
      <Head>
        <title>Ваши заказы | IQ Manager</title>
        <meta name="description" content="список всех ваших заказов" />
      </Head>

      <section>
        <div className="__container">
          <h1 className="pageTitle">Ваши заказы</h1>

          <div className={styles.orderBody}>
            <OrderFilter status={query.filter as ORDER_STATUS_ENUM} />

            <ul className={styles.orderList}>
              {orders.basket.map((order) => (
                <OrderCard key={order.id} order={order} {...callbacks} />
              ))}
            </ul>

            {orders.size === 0 ? null : (
              <Pagination
                pathname="/orders"
                query={query}
                length={Math.ceil(orders.size / DEFAULT_QUANTITY)}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default OrdersPage;
