import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { Breadcrumbs } from '@common/ui';
import { useResizeObserver } from '@common/hooks';

import { CategoriesMenu, CategoriesSubmenu } from '@categories/components';

import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type SubcategoriesPagePropsType = {
  activeId: number;
  menu: CategoriesType.Menu[];
  submenu: CategoriesType.Menu[];
  breadcrumbs: BreadcrumbsType.Data;
};

export const getServerSideProps = (async ({ params }) => {
  const { ids } = params as { ids: string[] };

  const currentId = ids.at(-1)!;

  const [menu, submenu, breadcrumbs] =
    await CategoriesService.loadSubcategoriesPageData(currentId);

  return {
    props: {
      ...(await serverSideTranslations('ru', [
        'common',
        'header',
        'footer',
        'modals',
        'sidebar',
        'categories',
      ])),
      activeId: Number(ids[0]),
      menu,
      submenu,
      breadcrumbs,
    },
  };
}) satisfies GetServerSideProps<SubcategoriesPagePropsType>;

const SubcategoriesPage = ({
  activeId,
  menu,
  submenu,
  breadcrumbs,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useResizeObserver();

  return (
    <>
      <Head>
        <title>{`IQManager | ${breadcrumbs.links.at(-1)?.label}`}</title>
      </Head>

      <div className={`${styles.categoryShell} __container`}>
        <CategoriesMenu menu={menu} activeId={activeId} mobile={isMobile} />
        <div>
          <div className={styles.categoryHeader}>
            <Breadcrumbs links={breadcrumbs.links} mobile={isMobile} />
          </div>

          <CategoriesSubmenu
            submenu={submenu}
            title={breadcrumbs.title}
            path={breadcrumbs.path}
            mobile={isMobile}
          />
        </div>
      </div>
    </>
  );
};

export default SubcategoriesPage;
