import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';

import { BANNERS_DICTIONARY } from '@common/const';
import { Aside } from '@common/ui';
import { Breadcrumbs, CategoryList } from '@common/components';
import { useScreenSize } from '@common/hooks';

import { CategoriesMenu, CategoryBanner } from '@categories/components';
import { CategoriesService } from '@categories/services';

import styles from './page.module.scss';

type SubcategoriesPageProps = {
  activeId: number;
  list: CategoriesType.Data[];
  currentCategory: CategoriesType.Data;
  subCategories: CategoriesType.Data[];
  breadcrumbs: BreadcrumbsType.Data;
};

export const getServerSideProps = (async ({ params }) => {
  const { ids } = params as { ids: string[] };

  const currentId = ids.at(-1)!;

  const [list, { currentCategory, subCategories }, breadcrumbs] =
    await CategoriesService.loadSubcategoriesPageData(currentId);

  return {
    props: {
      activeId: Number(ids[0]),
      list,
      currentCategory,
      subCategories,
      breadcrumbs,
    },
  };
}) satisfies GetServerSideProps<SubcategoriesPageProps>;

const SubcategoriesPage = ({
  activeId,
  list,
  currentCategory,
  subCategories,
  breadcrumbs,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useScreenSize();

  return (
    <>
      <Head>
        <title>
          {/manager\s*$/i.test(currentCategory.metaTitle ?? '')
            ? currentCategory.metaTitle
            : `${currentCategory.metaTitle || currentCategory.categoryNames} | IQ Manager`}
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
          {BANNERS_DICTIONARY[currentCategory.id] ? (
            <CategoryBanner data={BANNERS_DICTIONARY[currentCategory.id]} />
          ) : null}
        </div>
      </section>

      <section>
        <div className={`${styles.categoryShell} __container`}>
          <Aside title="Все категории">
            <CategoryList list={list} activeId={activeId} hasPopular />
          </Aside>

          <div>
            <div className={styles.categoryHeader}>
              <Breadcrumbs links={breadcrumbs.links} mobile={isMobile} />
            </div>

            <CategoriesMenu
              menu={subCategories}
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
