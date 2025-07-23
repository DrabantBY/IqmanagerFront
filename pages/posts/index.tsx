import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { BreadcrumbsType } from '@common/types';
import type { PostsType } from '@posts/types';

import Head from 'next/head';

import { QUANTITY } from '@common/const';
import { Breadcrumbs } from '@common/ui';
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
};

export const getServerSideProps = (async ({ query }) => {
  const [list, breadcrumbs] = await PostsService.loadPostsPageData(
    query as PostsType.QueryParams,
  );

  return {
    props: {
      query,
      list,
      breadcrumbs,
    },
  };
}) satisfies GetServerSideProps<PostsPagePropsType>;

const PostsPage = ({
  query,
  list,
  breadcrumbs,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const isMobile = useResizeObserver();

  return (
    <>
      <Head>
        <title>IQManager | посты</title>
      </Head>

      <div className={`${styles.postsShell} __container`}>
        <PostsFilter query={query} mobile={isMobile} />

        {list.posts.length > 0 ? (
          <>
            <div>
              <div className={styles.postsHeader}>
                <Breadcrumbs
                  links={[
                    { label: 'Все категории', href: '' },
                    ...breadcrumbs.links,
                  ]}
                  mobile={isMobile}
                />
                <Sorting pathname="/posts" query={query} />
              </div>
              <PostsList list={list} />
            </div>
            <Pagination
              length={Math.ceil(list.totalCount / QUANTITY)}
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
    </>
  );
};

export default PostsPage;
