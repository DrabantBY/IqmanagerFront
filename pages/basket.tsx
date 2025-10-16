import Head from 'next/head';
import BasketPageContainer from '../components/PAGES/Basket/BasketPageContainer';

const Basket = () => {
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
      <BasketPageContainer />
    </>
  );
};

export default Basket;
