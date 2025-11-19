import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { FavoriteType } from '@favorites/types';

import Head from 'next/head';

import { FavoriteList } from '@favorites/components';
import { FavoritesService } from '@favorites/services';

type FavoritesPageProps = {
  posts: FavoriteType.Data[];
};

export const getServerSideProps = (async () => {
  const posts = await FavoritesService.loadList();

  return {
    props: {
      posts,
    },
  };
}) satisfies GetServerSideProps<FavoritesPageProps>;

const FavoritesPage = ({
  posts,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
      <Head>
        <title>Избранное | IQ Manager</title>
        <meta name="description" content="Понравившиеся вам объявления" />
      </Head>
      <section>
        <div className="__container">
          <FavoriteList posts={posts} />
        </div>
      </section>
    </>
  );
};

export default FavoritesPage;
