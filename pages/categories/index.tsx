import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CategoriesType } from '@categories/types';

import Head from 'next/head';

import { CategoriesMenu, PopularCategories } from '@categories/components';
import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type CategoriesPagePropsType = {
  menu: CategoriesType.Menu[];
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
        <title>IQManager | категории</title>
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
