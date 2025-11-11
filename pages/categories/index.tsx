import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { PostType } from '@common/types';

import Head from 'next/head';

import { Aside } from '@common/ui';

import { PopularMenu, PopularPosts } from '@categories/components';
import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type CategoriesPageProps = {
  posts: PostType.Card[];
};

export const getServerSideProps = (async () => {
  const posts = await CategoriesService.loadPopularList();
  return {
    props: {
      posts,
    },
  };
}) satisfies GetServerSideProps<CategoriesPageProps>;

const CategoriesPage = ({
  posts,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
      <Head>
        <title>Все категории | IQ Manager</title>
        <meta
          name="description"
          content="список всех категорий и популярных объявлений"
        />
      </Head>
      <section>
        <div className="__container">
          <div className={styles.categoryShell}>
            <Aside title="Все категории">
              <PopularMenu />
            </Aside>
            <PopularPosts posts={posts} />
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoriesPage;
