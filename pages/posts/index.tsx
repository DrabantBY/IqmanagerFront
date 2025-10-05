import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { PostsType } from '@posts/types';
import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';

import { DEFAULT_QUANTITY, BANNERS_DICTIONARY } from '@common/const';
import { Aside, Breadcrumbs, CategoryList } from '@common/ui';
import { useResizeObserver } from '@common/hooks';
import { CategoryBanner } from '@categories/components';

import {
  PostsFilter,
  PostsList,
  Pagination,
  Sorting,
  PostsFilterMobile,
} from '@posts/components';

import { PostsService } from '@posts/services';

import styles from './page.module.scss';

type PostsPagePropsType = {
  query: Record<string, string | string[] | undefined>;
  posts: PostsType.Item[];
  total: number;
  breadcrumbs: BreadcrumbsType.Data;
  currentCategory: CategoriesType.Data;
  parentCategory: CategoriesType.Data;
  subCategories: CategoriesType.Data[];
};

export const getServerSideProps = (async ({ query }) => {
  const [
    { posts, totalCount },
    breadcrumbs,
    { currentCategory: parentCategory, subCategories },
  ] = await PostsService.loadPostsPageData(
    query as PostsType.QueryParams & { idParent: string },
  );

  return {
    props: {
      query,
      posts,
      breadcrumbs,
      total: totalCount,
      currentCategory: subCategories.find(({ id }) => id === Number(query.id))!,
      parentCategory,
      subCategories,
    },
  };
}) satisfies GetServerSideProps<PostsPagePropsType>;

const PostsPage = ({
  query,
  posts,
  total,
  breadcrumbs,
  currentCategory,
  parentCategory,
  subCategories,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useResizeObserver();

  return (
    <>
      <Head>
        <title>
          {`${currentCategory.metaTitle || currentCategory.categoryNames} | IQManager`}
        </title>
        <meta
          name="description"
          content={
            currentCategory.metaDescription ||
            `список объявлений категории ${currentCategory.categoryNames}`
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

      {posts.length === 0 ? (
        <section>
          <div className="__container">
            <CategoryBanner data={BANNERS_DICTIONARY.nodata} />
          </div>
        </section>
      ) : (
        <section>
          <div className={`${styles.postsShell} __container`}>
            <h2 className={styles.postsMobileTitle}>
              {breadcrumbs.links.at(-1)?.label}
            </h2>

            {isMobile ? null : (
              <Aside title="Фильтры">
                <CategoryList
                  list={subCategories}
                  activeId={currentCategory.id}
                  title={parentCategory.categoryNames}
                  size={5}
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

                <Breadcrumbs
                  links={[
                    { label: 'Все категории', href: '' },
                    ...breadcrumbs.links,
                  ]}
                  mobile={isMobile}
                />
                <Sorting pathname="/posts" query={query} mobile={isMobile} />
              </div>
              <PostsList posts={posts} />
              <Pagination
                length={Math.ceil(total / DEFAULT_QUANTITY)}
                query={query}
                pathname="/posts"
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default PostsPage;
