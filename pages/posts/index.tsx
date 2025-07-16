import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { BreadcrumbsType } from '@common/types';
import type { PostsType } from '@posts/types';

import Head from 'next/head';

import { PostsFilter, PostsList } from '@posts/components';
import { PostsService } from '@posts/services';

import styles from './page.module.scss';

type PostsPagePropsType = {
  list: PostsType.List;
  breadcrumbs: BreadcrumbsType.Data;
};

export const getServerSideProps = (async ({ query }) => {
  const params = {
    p: query.p ?? 0,
    q: query.q ?? 10,
    c: query.c ?? 'Россия',
    r: query.r ?? 'Москва и Московская обл.',
    city: query.city ?? 'Москва',
    ...query,
  } as PostsType.QueryParams;

  const [list, breadcrumbs] = await PostsService.loadPostsPageData(params);

  return {
    props: { list, breadcrumbs },
  };
}) satisfies GetServerSideProps<PostsPagePropsType>;

const PostsPage = (
  props: InferGetServerSidePropsType<typeof getServerSideProps>,
) => {
  return (
    <>
      <Head>
        <title>IQManager | посты</title>
      </Head>

      <div className={`${styles.postsShell} __container`}>
        <PostsFilter />
        <PostsList {...props} />
      </div>
    </>
  );
};

export default PostsPage;
