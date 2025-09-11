import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CategoriesType } from '@categories/types';

import Head from 'next/head';

import { CategoriesMenu, PopularCategories } from '@categories/components';
import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type CategoriesPagePropsType = {
  menu: CategoriesType.Data[];
  popular: CategoriesType.PopularPost[];
};

export const getServerSideProps = (async () => {
  const [menu, popular] = await CategoriesService.loadCategoriesPageData();
  return {
    props: {
      menu,
      popular,
    },
  };
}) satisfies GetServerSideProps<CategoriesPagePropsType>;

const CategoriesPage = ({
  menu,
  popular,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
      <Head>
        <title>Все категории | IQManager</title>
        <meta
          name="description"
          content="список всех категорий и популярных объявлений"
        />
      </Head>
      <section>
        <div className={`${styles.categoryShell} __container`}>
          <CategoriesMenu menu={menu} />
          <PopularCategories categories={popular} />
        </div>
      </section>
    </>
  );
};

export default CategoriesPage;
