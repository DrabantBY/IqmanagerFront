//loc ok
//seo ok

import React from 'react';
import { AppState, wrapper } from '../../store/store';
import { connect, useSelector } from 'react-redux';
import { LoaderMain } from '../../components/UI/Loaders/LoaderMain';
import { fetchPostById } from '../../store/Posts/postByIdSlice';
import PostPageContainer from '../../components/PAGES/SinglePost/PostPageContainer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ErrorContainer from '../../components/UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import Head from 'next/head';
import { CLIENT_SERVER_BASE } from '../../consts/url';

const Posts = ({ seoData }: Props) => {
  const post = useSelector((state: AppState) => state.postById);

  return (
    <>
      <Head>
        {seoData ? (
          <React.Fragment>
            <title>{seoData.title}</title>
            <meta name="keywords" content={seoData.keyword} />
            <link rel="canonical" href={seoData.canonical} />
            <meta name="description" content={seoData.description} />
          </React.Fragment>
        ) : post && post.postData ? (
          <React.Fragment>
            <title>{post.postData.name}</title>
            <meta name="description" content={post.postData.title} />
          </React.Fragment>
        ) : (
          <></>
        )}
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
      if (!slug || !Array.isArray(slug) || !slug[0]) {
        return {
          notFound: true,
        };
      }

      const id = parseInt(slug[0]);

      await store.dispatch(
        fetchPostById(id, (locale ?? 'ru') as LocalesEnum),
      );

      let seoData = null;
      try {
        const seoDataRes = await fetch(
          `${CLIENT_SERVER_BASE}/api/seoPost/${id}`,
        );
        seoData = await seoDataRes.json();
      } catch (error) {
        console.log(error);
      }

      return {
        props: {
          ...(await serverSideTranslations(locale ?? 'ru', [
            'common',
            'header',
            'footer',
            'modals',
            'sidebar',
            'singlepost',
          ])),
          seoData,
        },
      };
    },
);


interface Props {
  seoData: {
    title: string; //ok
    description: string; //ok
    keyword: string; //ok
    canonical: string; //ok

    postId: number; //not needed
    id: number; // not needed
    robot: string; // not needed
    contentType: string; // not needed
  };
}
