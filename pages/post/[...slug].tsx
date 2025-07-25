import { Fragment } from 'react';
import { AppState, wrapper } from '../../store/store';
import { connect, useSelector } from 'react-redux';
import { LoaderMain } from '../../components/UI/Loaders/LoaderMain';
import { fetchPostById } from '../../store/Posts/postByIdSlice';
import PostPageContainer from '../../components/PAGES/SinglePost/PostPageContainer';
import ErrorContainer from '../../components/UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import Head from 'next/head';

const Posts = () => {
  const post = useSelector((state: AppState) => state.postById);

  return (
    <>
      <Head>
        {post && post.postData ? (
          <Fragment>
            <title>{post.postData.name}</title>
            <meta name="description" content={post.postData.title} />
          </Fragment>
        ) : null}
      </Head>
      {post.loading && <LoaderMain />}
      {post.error && (
        <ErrorContainer title="Что-то пошло не так" icon={<EmojiSadIcon />} />
      )}
      {post && post.postData && (
        <section className="flex animate-fadein flex-col items-center w-full h-auto min-h-screen ">
          <PostPageContainer post={post.postData} />
        </section>
      )}
    </>
  );
};

export default connect((state: AppState) => state)(Posts);

export const getServerSideProps = wrapper.getServerSideProps(
  (store) =>
    async ({ query, locale }) => {
      const slug = query.slug;
      if (!slug || !Array.isArray(slug) || !slug[0])
        return {
          notFound: true,
        };

      const id = parseInt(slug[0]);

      await store.dispatch(fetchPostById(id, (locale ?? 'ru') as LocalesEnum));

      return {
        props: {},
      };
    },
);
