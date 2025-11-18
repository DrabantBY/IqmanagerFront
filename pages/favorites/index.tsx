import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { FavoriteType } from '@favorites/types';

import Head from 'next/head';

import { FavoriteList } from '@favorites/components';
import { FavoritesService } from '@favorites/services';

type FavoritesPageProps = {
  posts: FavoriteType.Data[];
};

export const getServerSideProps = (async ({ req }) => {
  const headers = { Cookie: `access_token=${req.cookies['access_token']}` };
  const posts = await FavoritesService.loadList(headers);

  const diagnostic = {
    cookies: req.cookies,
    headers: req.headers,
    nodeEnv: process.env.NODE_ENV,
    hasAccessToken: !!req.cookies['access_token'],
  };

  console.log('Diagnostic:', diagnostic);
  console.log('Headers', headers);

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
