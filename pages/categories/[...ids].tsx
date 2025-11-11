import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CommonType } from '@common/types';
import type { CategoriesType } from '@categories/types';

import Head from 'next/head';

import { BANNERS_DICTIONARY } from '@common/const';
import { Aside } from '@common/ui';
import { Breadcrumbs, CategoryList } from '@common/components';
import { useScreenSize } from '@common/hooks';
import { parseHistory } from '@common/utils';

import { CategoriesMenu } from '@categories/components';
import { CategoriesService } from '@categories/services';

import { BannerSwiper } from '@banners/BannerSwiper';
import { LayoutBanner } from '@banners/LayoutBanner';
import { SantaClausBanner } from '@banners/SantaClausBanner';
import { ChildrenBanner } from '@banners/ChildrenBanner';
import { FamilyBanner } from '@banners/FamilyBanner';
import { PerformerBanner } from '@banners/PerformerBanner';
import { ChecklistBanner } from '@banners/ChecklistBanner';

import { BREADCRUMBS_JSON_LD } from 'public/scripts/jsonLd';

import styles from './page.module.scss';

type SubcategoriesPageProps = {
  activeId: number;
  list: CategoriesType.Data[];
  currentCategory: CategoriesType.Data;
  subCategories: CategoriesType.Data[];
  breadcrumbs: CommonType.Breadcrumbs | null;
  seoBreadcrumbs: string;
};

export const getServerSideProps = (async ({ params }) => {
  const { ids } = params as { ids: string[] };

  const currentId = ids.at(-1)!;

  const [list, { currentCategory, subCategories }] =
    await CategoriesService.loadSubcategoriesPageData(currentId);

  const breadcrumbs = parseHistory(currentCategory.history);

  const seoBreadcrumbs = BREADCRUMBS_JSON_LD(
    'categories',
    breadcrumbs?.links ?? [],
  );

  return {
    props: {
      activeId: Number(ids[0]),
      list,
      currentCategory,
      subCategories,
      breadcrumbs,
      seoBreadcrumbs,
    },
  };
}) satisfies GetServerSideProps<SubcategoriesPageProps>;

const SubcategoriesPage = ({
  activeId,
  list,
  currentCategory,
  subCategories,
  breadcrumbs,
  seoBreadcrumbs,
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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: seoBreadcrumbs,
          }}
        />
      </Head>

      <section>
        <div className="__container">
          {currentCategory.id === 1675 ? (
            <BannerSwiper>
              <SantaClausBanner />
              <ChildrenBanner />
              <FamilyBanner />
              <ChecklistBanner />
              <PerformerBanner />
            </BannerSwiper>
          ) : (
            <BannerSwiper>
              <LayoutBanner
                text={
                  BANNERS_DICTIONARY[currentCategory.id] ??
                  BANNERS_DICTIONARY.nodata
                }
                hasAction={!BANNERS_DICTIONARY[currentCategory.id]}
              />
              <PerformerBanner />
            </BannerSwiper>
          )}
        </div>
      </section>

      <section>
        <h1 className="pageTitle">{currentCategory.categoryNames}</h1>

        <div className={`${styles.categoryShell} __container`}>
          <Aside title="Все категории">
            <CategoryList list={list} activeId={activeId} hasPopular />
          </Aside>

          {breadcrumbs ? (
            <div>
              <div className={styles.categoryHeader}>
                <Breadcrumbs links={breadcrumbs.links} mobile={isMobile} />
              </div>
              <CategoriesMenu menu={subCategories} path={breadcrumbs.path} />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
};

export default SubcategoriesPage;
