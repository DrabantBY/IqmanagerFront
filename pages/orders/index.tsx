import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { OrderType } from '@orders/types';
import type { ORDER_STATUS_ENUM } from '@orders/enums';

import Head from 'next/head';

import { DEFAULT_QUANTITY } from '@common/const';
import { Pagination } from '@common/components';

import { OrderCard, OrderFilter } from '@orders/components';
import { useOrderState } from '@orders/hooks';

import styles from './page.module.scss';

type OrdersPageProps = {
  query: Record<string, string | string[] | undefined>;
  // basket: OrderType.Data[];
  // total: number;
};

export const getServerSideProps = (async ({ req, query }) => {
  // const { guest_session } = req.cookies;
  console.log(req.cookies);
  // const headers = { 'X-Guest-Session': guest_session };
  // console.log(headers);

  // const { basket, size } = await OrderService.loadList(
  //   query as OrderType.QueryParams,
  //
  // );

  return {
    props: {
      query,
      // basket,
      // total: size,
    },
  };
}) satisfies GetServerSideProps<OrdersPageProps>;

const OrdersPage = ({
  query,
  // basket,
  // total,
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
