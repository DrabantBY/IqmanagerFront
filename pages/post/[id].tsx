import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { PostType } from '@common/types';

import Head from 'next/head';

import { PostService } from '@post/services';

import PostPageContainer from '../../components/PAGES/SinglePost/PostPageContainer';

type PostPageProps = {
  post: PostType.Description;
};

export const getServerSideProps = (async ({ params, query }) => {
  const { id } = params as { id: string };

  const post = await PostService.load(
    id,
    query.categoryId as string | undefined,
  );

  return {
    props: {
      post,
    },
  };
}) satisfies GetServerSideProps<PostPageProps>;

const PostPage = ({
  post,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
      <Head>
        <title>{`${post.name} - ${post.categoryName ?? 'популярно сейчас'} | IQ Manager`}</title>
        <meta name="description" content="" />
      </Head>

      <div className="__container">
        <PostPageContainer post={post} />
      </div>
    </>
  );
};

export default PostPage;
