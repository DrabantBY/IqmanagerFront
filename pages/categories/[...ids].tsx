import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';

import { BANNERS_DICTIONARY } from '@common/const';
import { useResizeObserver } from '@common/hooks';
import { Breadcrumbs, CategoryBanner } from '@common/ui';

import {
  CategoriesMenu,
  CategoriesSubmenu,
  ChildBanner,
} from '@categories/components';

import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type SubcategoriesPagePropsType = {
  activeId: number;
  menu: CategoriesType.Data[];
  currentCategory: CategoriesType.Data;
  subCategories: CategoriesType.Data[];
  breadcrumbs: BreadcrumbsType.Data;
};

export const getServerSideProps = (async ({ params }) => {
  const { ids } = params as { ids: string[] };

  const currentId = ids.at(-1)!;

  const [menu, { currentCategory, subCategories }, breadcrumbs] =
    await CategoriesService.loadSubcategoriesPageData(currentId);

  return {
    props: {
      activeId: Number(ids[0]),
      menu,
      currentCategory,
      subCategories,
      breadcrumbs,
    },
  };
}) satisfies GetServerSideProps<SubcategoriesPagePropsType>;

const SubcategoriesPage = ({
  activeId,
  menu,
  currentCategory,
  subCategories,
  breadcrumbs,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useResizeObserver();

  return (
    <>
      <Head>
        <title>
          {currentCategory.metaTitle ||
            `${currentCategory.categoryNames} | IQManager`}
        </title>
        <meta
          name="description"
          content={
            currentCategory.metaDescription ||
            `список разделов категории ${currentCategory.categoryNames}`
          }
        />
      </Head>

      <section>
        <div className="__container">
          {currentCategory.id === 1675 ? (
            <ChildBanner data={BANNERS_DICTIONARY[currentCategory.id]} />
          ) : null}
          {BANNERS_DICTIONARY[currentCategory.id] &&
          currentCategory.id !== 1675 ? (
            <CategoryBanner data={BANNERS_DICTIONARY[currentCategory.id]} />
          ) : null}
        </div>
      </section>

      <section>
        <div className={`${styles.categoryShell} __container`}>
          <CategoriesMenu menu={menu} activeId={activeId} />
          <div>
            <div className={styles.categoryHeader}>
              <Breadcrumbs links={breadcrumbs.links} mobile={isMobile} />
            </div>

            <CategoriesSubmenu
              submenu={subCategories}
              title={breadcrumbs.title}
              path={breadcrumbs.path}
              mobile={isMobile}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default SubcategoriesPage;
