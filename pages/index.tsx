import TabletPlusContents from '../components/PAGES/Landing/TabletPlusContents';

import Head from 'next/head';

const Home = () => {
  return (
    <>
      <Head>
        <title>
          IQManager | Каталог артистов на праздник. Артисты и шоу на праздник.
          База артистов
        </title>
        <meta name="apple-mobile-web-app-title" content="IQManager" />
        <meta
          name="description"
          content="Первый интернет-магазин артистов в России! Большая база, оригинальные жанры на любой праздник: для детских и взрослых мероприятий"
        />
      </Head>
      <div>
        <TabletPlusContents />
      </div>
    </>
  );
};

export default Home;
