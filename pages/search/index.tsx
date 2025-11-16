import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { PostType } from '@common/types';
import type { SearchType } from '@search/types';

import Head from 'next/head';

import { DEFAULT_QUANTITY } from '@common/const';
import { Aside } from '@common/ui';
import { NoData, Pagination } from '@common/components';
import { useScreenSize } from '@common/hooks';

import { Sorting } from '@posts/components';

import {
  SearchCards,
  SearchFilter,
  SearchFilterMobile,
} from '@search/components';
import { SearchService } from '@search/services';

import { BREADCRUMBS_JSON_LD } from 'public/scripts/jsonLd';

import styles from './page.module.scss';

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
                <SearchFilter
                  initialValues={query as unknown as SearchType.Params}
                />
              </Aside>
            )}

            <div className={styles.searchBody}>
              <div className={styles.searchHeader}>
                {mobile ? (
                  <SearchFilterMobile
                    initialValues={query as unknown as SearchType.Params}
                  />
                ) : null}

                <Sorting pathname="/search" query={query} mobile={mobile} />
              </div>

              {total === 0 ? (
                <NoData
                  className={styles.searchNoData}
                  title="Что искалось, не нашлось..."
                />
              ) : (
                <>
                  <SearchCards posts={posts} />{' '}
                  <Pagination
                    length={Math.ceil(total / DEFAULT_QUANTITY)}
                    query={query}
                    pathname="/search"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SearchPage;
