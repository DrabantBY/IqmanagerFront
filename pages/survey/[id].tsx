import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import React from 'react';
import Head from 'next/head';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { Survey } from '../../components/PAGES/CMS/Sections/ServeysSection/model/types';
import { LoaderMain } from '../../components/UI/Loaders/LoaderMain';
import PageHeader from '../../components/UI/PageHeader';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import SurveyForm from '../../components/PAGES/Surveys/SurveyForm';

const SurveyPage = ({ survey }: { survey: Survey | null }) => {
  const router = useRouter();

  if (router.isFallback || !survey) {
    return <LoaderMain />;
  }

  return (
    <>
      <Head>
        <title>Опрос: {survey.eventType}</title>
      </Head>
      <div className="animate-fadein">
        <PageHeader title={survey.eventType} />
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px] flex justify-center items-start min-h-[70vh]">
          <SurveyForm survey={survey} />
        </section>
      </div>
    </>
  );
};

export default SurveyPage;

export const getServerSideProps: GetServerSideProps = async ({
  params,
  locale,
}) => {
  const { id } = params || {};

  try {
    const survey = await getSurveyById(Number(id));
    const translations = await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'contacts',
    ]);

    if (!survey) {
      return { notFound: true };
    }

    return {
      props: {
        survey,
        ...translations,
      },
    };
  } catch (error) {
    console.error('Failed to fetch survey:', error);
    return {
      props: {
        survey: null,
        ...(await serverSideTranslations(locale as string, [
          'common',
          'header',
          'footer',
          'sidebar',
          'modals',
          'contacts',
        ])),
      },
    };
  }
};

export async function getSurveyById(id: number): Promise<Survey | null> {
  const res = await fetch(`${CLIENT_SERVER_BASE}/api/survey/${id}`);
  if (!res.ok) return null;
  return res.json();
}
