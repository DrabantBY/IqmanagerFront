//seo ok
//loc todo

import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import FavoritesPageContainer from '../components/PAGES/Favorites/FavoritesPageContainer';

const Favorites = () => {
  const { t } = useTranslation('favorites');
  return (
    <>
      <Head>
        <title>{t('favorites-header')} | IQManager</title>
        <meta
          name="description"
          content={
            'Organization of holidays and events in Moscow and the region. You can collect and book the event yourself. We provide constantly updated database of artists and api, the opportunity to place an ad for the service for free.'
          }
        />
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      <FavoritesPageContainer />
    </>
  );
};

export default Favorites;
export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'favorites',
    ])),
  },
});
