import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CategoriesType } from '@categories/types';

import Head from 'next/head';

import { useResizeObserver } from '@common/hooks';

import { CategoriesMenu, PopularCategories } from '@categories/components';
import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type CategoriesPagePropsType = {
  menu: CategoriesType.Menu[];
  popular: CategoriesType.Popular[];
};

export const getServerSideProps = (async () => {

 try {
   const [menu, popular] = await CategoriesService.loadCategoriesPageData();
   return {
     props: {
       menu,
       popular,
     },
   };
 } catch  {
   console.log("серверная ошибка получения данных на странице категорий");
   return {
     props: {
       menu: [],
       popular: [],
     },
   };
 }



}) satisfies GetServerSideProps<CategoriesPagePropsType>;

const CategoriesPage = ({
  menu,
  popular,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useResizeObserver();

  return (
    <>
      <Head>
        <title>IQManager | категории</title>
      </Head>

      <div className={`${styles.categoryShell} __container`}>
        <CategoriesMenu menu={menu} mobile={isMobile} />
        <PopularCategories categories={popular} />
      </div>
    </>
  );
};

export default CategoriesPage;
