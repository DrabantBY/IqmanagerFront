import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { ORDER_STATUS_ENUM } from '@orders/enums';

import Head from 'next/head';

import { OrderFilter, OrderList } from '@orders/components';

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
  return (
    <>
      <Head>
        <title>Ваши заказы | IQ Manager</title>
        <meta name="description" content="список всех ваших заказов" />
      </Head>

      <section>
        <div className="__container">
          <h1 className="pageTitle">Ваши заказы</h1>
          <OrderFilter status={query.filter as ORDER_STATUS_ENUM} />
          <OrderList query={query} />
        </div>
      </section>
    </>
  );
};

export default OrdersPage;
