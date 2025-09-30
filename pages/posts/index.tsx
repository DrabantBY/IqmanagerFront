import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { PostsType } from '@posts/types';
import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';

import {
  DEFAULT_QUANTITY,
  BANNERS_DICTIONARY,
  DEFAULT_PAGE,
} from '@common/const';
import { Breadcrumbs } from '@common/ui';
import { useResizeObserver } from '@common/hooks';
import { CategoryBanner } from '@categories/components';

import {
  PostsFilter,
  PostsList,
  Pagination,
  Sorting,
  HeadTags,
} from '@posts/components';

import { PostsService } from '@posts/services';

import styles from './page.module.scss';

type PostsPagePropsType = {
  query: Record<string, string | string[] | undefined>;
  list: PostsType.List;
  breadcrumbs: BreadcrumbsType.Data;
  currentCategory: CategoriesType.Data;
};

export const getServerSideProps = (async ({ query }) => {
  const [list, breadcrumbs, { currentCategory }] =
    await PostsService.loadPostsPageData(query as PostsType.QueryParams);

  return {
    props: {
      query,
      list,
      breadcrumbs,
      currentCategory,
    },
  };
}) satisfies GetServerSideProps<PostsPagePropsType>;

const PostsPage = ({
  query,
  list,
  breadcrumbs,
  currentCategory,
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

        <HeadTags
          id={query.id as string}
          page={Number(query.p) || DEFAULT_PAGE}
          size={list.totalCount}
        />
      </Head>

      <section>
        <div className="__container">
          {BANNERS_DICTIONARY[currentCategory.id] ? (
            <CategoryBanner data={BANNERS_DICTIONARY[currentCategory.id]} />
          ) : null}
        </div>
      </section>

      {list.posts.length > 0 ? (
        <section>
          <div className={`${styles.postsShell} __container`}>
            <h2 className={styles.postsMobileTitle}>
              {breadcrumbs.links.at(-1)?.label}
            </h2>

            <PostsFilter
              initialValues={query as PostsType.QueryParams}
              mobile={isMobile}
            />

            <div className={styles.postsHeader}>
              <Breadcrumbs
                links={[
                  { label: 'Все категории', href: '' },
                  ...breadcrumbs.links,
                ]}
                mobile={isMobile}
              />
              <Sorting pathname="/posts" query={query} mobile={isMobile} />
            </div>

            <PostsList list={list} />
            <Pagination
              length={Math.ceil(list.totalCount / DEFAULT_QUANTITY)}
              query={query}
              pathname="/posts"
            />
          </div>
        </section>
      ) : (
        <section>
          <div className="__container">
            <CategoryBanner data={BANNERS_DICTIONARY.nodata} />
          </div>
        </section>
      )}
    </>
  );
};

export default PostsPage;
