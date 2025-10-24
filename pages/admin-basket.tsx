import AdminBasketPageContainer from 'components/PAGES/AdminBasket/AdminBasketPageContainer';
import Head from 'next/head';

const AdminBasket = () => {
  return (
    <>
      <Head>
        <title>Заказы | IQ Manager</title>
        <meta
          name="description"
          content={
            'Organization of holidays and events in Moscow and the region. You can collect and book the event yourself. We provide constantly updated database of artists and api, the opportunity to place an ad for the service for free.'
          }
        />
      </Head>
      <AdminBasketPageContainer />
    </>
  );
};

export default AdminBasket;
