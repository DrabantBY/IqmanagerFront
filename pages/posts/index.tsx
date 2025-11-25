import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { CommonType, PostType } from '@common/types';
import type { PostsType } from '@posts/types';
import type { CategoriesType } from '@categories/types';

import Head from 'next/head';

import { DEFAULT_QUANTITY, BANNERS_DICTIONARY } from '@common/const';
import { Breadcrumbs, CategoryList, Pagination } from '@common/components';
import { Aside } from '@common/ui';
import { useScreenSize } from '@common/hooks';
import { parseHistory } from '@common/utils';

import {
  PostsFilter,
  PostsList,
  Sorting,
  PostsFilterMobile,
  SearchPost,
} from '@posts/components';

import { BannerSwiper } from '@banners/BannerSwiper';
import { LayoutBanner } from '@banners/LayoutBanner';
import { SantaClausBanner } from '@banners/SantaClausBanner';
import { ChildrenBanner } from '@banners/ChildrenBanner';
import { FamilyBanner } from '@banners/FamilyBanner';
import { ChecklistBanner } from '@banners/ChecklistBanner';
import { PerformerBanner } from '@banners/PerformerBanner';

import { PostsService } from '@posts/services';

import { BREADCRUMBS_JSON_LD } from 'public/scripts/jsonLd';

import styles from './page.module.scss';

type PostsPageProps = {
  query: Record<string, string | string[] | undefined>;
  posts: PostType.Card[];
  total: number;
  breadcrumbs: CommonType.Breadcrumbs;
  currentCategory: CategoriesType.Data;
  parentCategory: CategoriesType.Data;
  subCategories: CategoriesType.Data[];
  seoBreadcrumbs: string;
  seoTagUrl: string;
};

export const getServerSideProps = (async ({ query }) => {
  if (!query.id || !query.idParent) {
    return {
      redirect: {
        destination: '/categories',
        permanent: true,
      },
    };
  }

  const [
    { posts, totalCount },
    { currentCategory: parentCategory, subCategories },
  ] = await PostsService.loadPostsPageData(query as PostsType.QueryParams);

  const breadcrumbs = parseHistory(parentCategory.history);

  const currentCategory = subCategories.find(
    ({ id }) => id === Number(query.id),
  )!;

  const seoBreadcrumbs = BREADCRUMBS_JSON_LD([
    ...breadcrumbs.links,
    { label: currentCategory.categoryNames, href: '' },
  ]);

  return {
    props: {
      query,
      posts,
      breadcrumbs,
      total: totalCount,
      currentCategory,
      parentCategory,
      subCategories,
      seoBreadcrumbs,
      seoTagUrl: `https://iqmanager.org/posts?id=${query.id}&idParent=${query.idParent}`,
    },
  };
}) satisfies GetServerSideProps<PostsPageProps>;

const PostsPage = ({
  query,
  posts,
  total,
  breadcrumbs,
  currentCategory,
  parentCategory,
  subCategories,
  seoBreadcrumbs,
  seoTagUrl,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useScreenSize();

  const amountPage = Math.ceil(total / DEFAULT_QUANTITY);
  const isFirstPage = !(Number(query.page) > 1);
  const isLastPage = (Number(query.page) || 1) === amountPage;

  return (
    <>
      <Head>
        <title>{`${currentCategory.categoryNames}${isFirstPage ? '' : ` - Страница ${Number(query.page)} из ${amountPage} (${total})`} | IQ Manager`}</title>
        <meta
          name="description"
          content={
            currentCategory.metaDescription ||
            `список объявлений категории ${currentCategory.categoryNames}`
          }
          data-next-head=""
        />
        <link rel="first" href={`${seoTagUrl}&page=1`} />
        <link
          rel="canonical"
          href={`${seoTagUrl}&page=${Number(query.page) || 1}`}
        />

        {isFirstPage ? null : (
          <link
            rel="prev"
            href={`${seoTagUrl}&page=${Number(query.page) - 1}`}
          />
        )}

        {isLastPage ? null : (
          <>
            <link
              rel="next"
              href={`${seoTagUrl}&page=${(Number(query.page) || 1) + 1}`}
            />

            <link rel="last" href={`${seoTagUrl}&page=${amountPage}`} />
          </>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: seoBreadcrumbs,
          }}
        />
      </Head>

      <section>
        <div className="__container">
          {currentCategory.id === 107242 ? (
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
        <div className="__container">
          <h1 className="pageTitle">{`${currentCategory.categoryNames}${isFirstPage ? '' : ` - Страница ${Number(query.page)}`}`}</h1>

          <div className={styles.postsShell}>
            {isMobile ? null : (
              <Aside title="Фильтры">
                <SearchPost initialValues={query as PostsType.QueryParams} />

                <CategoryList
                  list={subCategories}
                  activeId={currentCategory.id}
                  title={parentCategory.categoryNames}
                  size={5}
                  path={breadcrumbs?.path}
                />
                <PostsFilter initialValues={query as PostsType.QueryParams} />
              </Aside>
            )}

            <div className={styles.postsBody}>
              <div className={styles.postsHeader}>
                {isMobile ? (
                  <PostsFilterMobile
                    initialValues={query as PostsType.QueryParams}
                  />
                ) : null}

                <Breadcrumbs links={breadcrumbs.links} mobile={isMobile} />
                <Sorting pathname="/posts" query={query} mobile={isMobile} />
              </div>

              {posts.length === 0 ? (
                <LayoutBanner text={BANNERS_DICTIONARY.nodata} hasAction />
              ) : (
                <PostsList posts={posts} categoryId={currentCategory.id} />
              )}

              {total ? (
                <Pagination
                  length={amountPage}
                  query={query}
                  pathname="/posts"
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PostsPage;
