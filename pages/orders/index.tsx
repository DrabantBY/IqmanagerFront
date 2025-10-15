import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { OrderType } from '@orders/types';

import Head from 'next/head';

import { Pagination } from '@common/components';

import { OrderService } from '@orders/services';

import styles from './page.module.scss';

import { useOrderState } from '@orders/hooks';
import { OrderCard } from '@orders/components';

type OrdersPageProps = {
  query: Record<string, string | string[] | undefined>;
  // basket: OrderType.Data[];
  // total: number;
};

export const getServerSideProps = (async ({ req, query }) => {
  const { access_token } = req.cookies;

  // const { basket, size } = await OrderService.loadList(
  //   query as OrderType.QueryParams,
  //   access_token,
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
  const { orders } = useOrderState(query);

  return (
    <>
      <Head>
        <title>Ваши заказы | IQManager</title>
        <meta name="description" content="список всех ваших заказов" />
      </Head>

      <section>
        <div className="__container">
          <ul>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default OrdersPage;
