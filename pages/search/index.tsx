import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { PostType } from '@common/types';
import type { SearchType } from '@search/types';

import Head from 'next/head';

import { DEFAULT_QUANTITY } from '@common/const';
import { Aside } from '@common/ui';
import { Pagination } from '@common/components';
import { useScreenSize } from '@common/hooks';

import { SearchService } from '@search/services';
import { BREADCRUMBS_JSON_LD } from 'public/scripts/jsonLd';

import styles from './page.module.scss';
import { Sorting } from '@posts/components';
import { SearchCards } from '@search/components';

type SearchPageProps = {
  query: Record<string, string | string[] | undefined>;
  posts: PostType.Card[];
  total: number;
  seoSearch: string;
};

export const getServerSideProps = (async ({ query }) => {
  const { posts, totalCount: total } = await SearchService.fetchList(
    query as unknown as SearchType.Params,
  );

  return {
    props: {
      query,
      posts,
      total,
      seoSearch: '',
    },
  };
}) satisfies GetServerSideProps<SearchPageProps>;

const SearchPage = ({
  query,
  posts,
  total,
  seoSearch,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const mobile = useScreenSize();

  return (
    <>
      <Head>
        <title>Поиск | IQ Manager</title>
        <meta
          name="description"
          content="страница результатов поиска объявлений"
        />
      </Head>

      <section>
        <div className="__container">
          <h1 className="pageTitle">Страница поиска</h1>

          <div className={styles.searchShell}>
            {mobile ? null : (
              <Aside title="Фильтры">
                null
                {/*<PostsFilter initialValues={query as PostsType.QueryParams} />*/}
              </Aside>
            )}

            <div className={styles.searchBody}>
              <div className={styles.searchHeader}>
                {/*{mobile ? (*/}
                {/*  <PostsFilterMobile*/}
                {/*    initialValues={query as PostsType.QueryParams}*/}
                {/*  />*/}
                {/*) : null}*/}

                <Sorting pathname="/posts" query={query} mobile={mobile} />
              </div>

              {posts.length === 0 ? null : <SearchCards posts={posts} />}

              {total ? (
                <Pagination
                  length={Math.ceil(total / DEFAULT_QUANTITY)}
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

export default SearchPage;
