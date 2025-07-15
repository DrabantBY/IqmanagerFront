import type { InferGetServerSidePropsType, GetServerSideProps } from 'next';
import type { PostsType } from '@posts/types';

import type { BreadcrumbsType } from '@common/types';

import Head from 'next/head';

import { PostsService } from '@posts/services';

import styles from './page.module.scss';

type PostsPagePropsType = {
  posts: PostsType.List;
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

  const [posts, breadcrumbs] = await PostsService.loadPostsPageData(params);

  return {
    props: { posts, breadcrumbs },
  };
}) satisfies GetServerSideProps<PostsPagePropsType>;

const PostsPage = ({
  posts,
  breadcrumbs,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
      <Head>
        <title>IQManager | посты</title>
      </Head>

      <div className={`${styles.postsShell} __container`}>
        {JSON.stringify(posts)}
      </div>
    </>
  );
};

export default PostsPage;
