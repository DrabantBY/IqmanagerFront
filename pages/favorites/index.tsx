import Head from 'next/head';

const FavoritesPage = () => {
  return (
    <>
      <Head>
        <title>Избранное | IQ Manager</title>
        <meta name="description" content="Понравившиеся вам предложения" />
      </Head>
      <h1 className="pageTitle">Избранное</h1>
    </>
  );
};

export default FavoritesPage;
