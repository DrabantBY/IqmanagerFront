import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { CommonType, PostType } from '@common/types';

import Head from 'next/head';
import Script from 'next/script';

import { Breadcrumbs, ProposalList } from '@common/components';
import { PostService } from '@post/services';
import { parseHistory } from '@common/utils';

import { ARTICLE_JSON_LD, BREADCRUMBS_JSON_LD } from 'public/scripts/jsonLd';

import PostPageContainer from '../../components/PAGES/SinglePost/PostPageContainer';

type PostPageProps = {
  post: PostType.Description;
  breadcrumbs: CommonType.Breadcrumbs;
  proposals: CommonType.Proposal[];
  seoBreadcrumbs: string;
  seoPost: string;
};

export const getServerSideProps = (async ({ params, query }) => {
  const { id } = params as { id: string };

  const [post, proposals] = await Promise.all([
    PostService.loadPostDetails(id, query.categoryId as string | undefined),
    PostService.loadPostProposals(
      id,
      (query.categoryId as string | undefined) ?? 1665,
    ),
  ]);

  const breadcrumbs = parseHistory(post.history, { hasPosts: true });

  const seoBreadcrumbs = BREADCRUMBS_JSON_LD([
    ...(breadcrumbs?.links ?? []),
    { label: post.name, href: '' },
  ]);

  const seoPost = ARTICLE_JSON_LD(
    id,
    query.categoryId ?? -1,
    post.name,
    post.title,
    post.image,
    post.dateCreation,
    post.dateEdit,
    post.categoryName,
  );

  return {
    props: {
      post,
      breadcrumbs,
      proposals,
      seoBreadcrumbs,
      seoPost,
    },
  };
}) satisfies GetServerSideProps<PostPageProps>;

const PostPage = ({
  post,
  breadcrumbs,
  proposals,
  seoBreadcrumbs,
  seoPost,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <>
      <Head>
        <title>{`${post.name} - ${post.categoryName ?? 'популярно сейчас'} | IQ Manager`}</title>
        <meta name="description" content="" />
      </Head>

      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: seoBreadcrumbs,
        }}
      />

      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: seoPost,
        }}
      />
      <section>
        <div className="__container">
          <h1 className="pageTitle">{post.name}</h1>
          <Breadcrumbs links={breadcrumbs.links} />
          <PostPageContainer post={post} />
        </div>
      </section>

      <section>
        <div className="__container">
          <ProposalList proposals={proposals} />
        </div>
      </section>
    </>
  );
};

export default PostPage;
