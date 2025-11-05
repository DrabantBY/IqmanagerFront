import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CommonType } from '@common/types';
import type { CategoriesType } from '@categories/types';

import Head from 'next/head';

import { Aside } from '@common/ui';
import { CategoryList } from '@common/components';
import { PopularPosts } from '@categories/components';
import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type CategoriesPageProps = {
  list: CategoriesType.Data[];
  posts: CommonType.Post[];
};

export const getServerSideProps = (async () => {
  const [list, posts] = await CategoriesService.loadCategoriesPageData();
  return {
    props: {
      list,
      posts,
    },
  };
}) satisfies GetServerSideProps<CategoriesPageProps>;

const CategoriesPage = ({
  list,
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
          <h1 className="pageTitle">Категории</h1>
          <div className={styles.categoryShell}>
            <Aside title="Все категории">
              <CategoryList list={list} hasPopular />
            </Aside>
            <PopularPosts posts={posts} />
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoriesPage;
