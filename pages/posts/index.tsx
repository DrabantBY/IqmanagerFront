import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { PostsType } from '@posts/types';
import type { CategoriesType } from '@categories/types';
import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';

import { DEFAULT_QUANTITY, BANNERS_DICTIONARY } from '@common/const';
import { Breadcrumbs, SimpleBanner } from '@common/ui';
import { useResizeObserver } from '@common/hooks';

import { PostsFilter, PostsList, Pagination, Sorting } from '@posts/components';
import { PostsService } from '@posts/services';

import styles from './page.module.scss';

//refactor error container (empty page)
import ErrorContainer from 'components/UI/Errors/ErrorContainer';
import { SearchIcon } from '@heroicons/react/outline';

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
          {currentCategory.metaTitle ?? currentCategory.categoryNames}
        </title>
        <meta
          name="description"
          content={currentCategory.metaDescription ?? ''}
        />
      </Head>
      <section>
        <div className={`${styles.postsShell} __container`}>
          <h2 className={styles.postsMobileTitle}>
            {breadcrumbs.links.at(-1)?.label}
          </h2>

          <PostsFilter
            initialValues={query as PostsType.QueryParams}
            mobile={isMobile}
          />

          {list.posts.length > 0 ? (
            <>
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

              {BANNERS_DICTIONARY[currentCategory.id] ? (
                <SimpleBanner text={BANNERS_DICTIONARY[currentCategory.id]} />
              ) : null}

              <PostsList list={list} />
              <Pagination
                length={Math.ceil(list.totalCount / Number(DEFAULT_QUANTITY))}
                query={query}
                pathname="/posts"
              />
            </>
          ) : (
            <ErrorContainer
              title="По вашему запросу ничего не найдено"
              icon={<SearchIcon />}
            >
              <h2 className="title">Попробуйте изменить параметры поиска</h2>
            </ErrorContainer>
          )}
        </div>
      </section>
    </>
  );
};

export default PostsPage;
