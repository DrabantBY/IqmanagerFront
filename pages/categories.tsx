//loc ok
//seo todo

import { useSelector } from 'react-redux';
import { LoaderMain } from '../components/UI/Loaders/LoaderMain';
import { fetchCategories } from '../store/Categories/categoriesSlice';
import { AppState } from '../store/store';
import { wrapper } from '../store/store';
import CategoriesPageContainer from '../components/PAGES/Categories/CategoriesPageContainer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { LocalesEnum } from '../components/Modal/LanguageAndLocation/LanguageSelection';
import { useTranslation } from 'next-i18next';
import { useSelectUserLocation } from '../hooks/useSelectUserLocation';
import Head from 'next/head';
import { CLIENT_SERVER_BASE } from '../consts/url';

const Categories = ({ seoData }: Props) => {
  const { loading, error, categoriesList } = useSelector(
    (state: AppState) => state.categories,
  );

  const { t } = useTranslation('common');
  useSelectUserLocation();

  return (
    <>
      <Head>
        {seoData ? (
          <>
            <title>{seoData.title}</title>
            <meta name="description" content={seoData.description} />
            <meta name="keywords" content={seoData.keywords} />
            <link rel="canonical" href={seoData.canonical} />
          </>
        ) : (
          <>
            <title>{t('categories')} | IQManager</title>
          </>
        )}
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      {loading && <LoaderMain />}
      {error && (
        <ErrorContainer
          showCategoriesGrid={true}
          title={t('something-went-wrong')}
          icon={<EmojiSadIcon />}
        />
      )}
      {categoriesList && !error && (
        <CategoriesPageContainer categoriesList={categoriesList} />
      )}
    </>
  );
};

interface Props {
  seoData: ICategorySeo;
}

export interface ICategorySeo {
  title: string;
  description: string;
  canonical: string;
  categoriesId: number;
  keywords: string;
}

export default Categories;

export const getServerSideProps = wrapper.getServerSideProps(
  (store) =>
    async ({ locale }) => {
      // DO NOT DELETE AWAIT !!!
      await store.dispatch(fetchCategories(locale as LocalesEnum));

      let seoData;
      try {
        const seoDataRes = await fetch(
          `${CLIENT_SERVER_BASE}/api/seoCategories/0`,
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
            'categories',
          ])),
          seoData: seoData ? seoData : null,
        },
      };
    },
);
