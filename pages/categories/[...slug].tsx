//loc ok
//seo ok

import { AppState, wrapper } from '../../store/store';
import { fetchCategoriesById } from '../../store/Categories/categoriesByIdSlice';
import { useSelector } from 'react-redux';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ErrorContainer from '../../components/UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { useTranslation } from 'next-i18next';
import { useSelectUserLocation } from '../../hooks/useSelectUserLocation';
import Head from 'next/head';
import { ICategorySeo } from '../categories';
import React from 'react';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { CategoryShell } from './CategoryShell';
import { fetchCategories } from '../../store/Categories/categoriesSlice';

const CategoriesById = ({ seoData }: Props) => {
  useSelectUserLocation();

  const categoriesById = useSelector((state: AppState) => state.categoriesById);
  const { t } = useTranslation('common');
  const { categoriesList } = useSelector((state: AppState) => state.categories);

  return (
    <>
      <Head>
        {seoData ? (
          <React.Fragment>
            <title>{seoData.title}</title>
            <meta name="keywords" content={seoData.keywords} />
            <link rel="canonical" href={seoData.canonical} />
            <meta name="description" content={seoData.description} />
          </React.Fragment>
        ) : categoriesById && categoriesById.categoryName ? (
          <React.Fragment>
            <title>{categoriesById.categoryName}</title>
          </React.Fragment>
        ) : null}
      </Head>
      {categoriesById && categoriesList && (
        <CategoryShell list={categoriesList} sublist={categoriesById} />
      )}
      {categoriesById && categoriesById.error && (
        <ErrorContainer
          title={t('something-went-wrong')}
          icon={<EmojiSadIcon />}
        />
      )}
    </>
  );
};

interface Props {
  seoData: ICategorySeo;
}

export default CategoriesById;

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

      await Promise.all([
        store.dispatch(fetchCategories(locale as LocalesEnum)),
        store.dispatch(
          fetchCategoriesById(id, (locale ?? 'ru') as LocalesEnum),
        ),
      ]);

      let seoData = null;

      try {
        const seoDataRes = await fetch(
          `${CLIENT_SERVER_BASE}/api/seoCategories/${id}`,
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
          seoData,
        },
      };
    },
);
