import Head from 'next/head';

import { FavoriteList, FavoriteProposal } from '@favorites/components';

const FavoritesPage = () => {
  return (
    <>
      <Head>
        <title>Избранное | IQ Manager</title>
        <meta name="description" content="Понравившиеся вам объявления" />
      </Head>
      <section>
        <div className="__container">
          <FavoriteList />
        </div>
      </section>

      <section>
        <div className="__container">
          <FavoriteProposal />
        </div>
      </section>
    </>
  );
};

export default FavoritesPage;
