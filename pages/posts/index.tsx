import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { BreadcrumbsType } from '@common/types';
import type { PostsType } from '@posts/types';

import Head from 'next/head';

import { QUANTITY } from '@common/const';
import { Pagination } from '@common/ui';
import { PostsFilter, PostsList } from '@posts/components';
import { PostsService } from '@posts/services';

import styles from './page.module.scss';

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
  return (
    <>
      <Head>
        <title>IQManager | посты</title>
      </Head>

      <div className={`${styles.postsShell} __container`}>
        <PostsFilter />
        <PostsList list={list} breadcrumbs={breadcrumbs} />
        <Pagination
          length={Math.ceil(list.totalCount / QUANTITY)}
          query={query}
          pathname="/posts"
        />
      </div>
    </>
  );
};

export default PostsPage;
