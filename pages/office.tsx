//seo ok
//loc ok

import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import ClientOfficePageContainer from '../components/PAGES/ClientOffice/ClientOfficePageContainer';
import { useSelector } from 'react-redux';
import { AppState } from '../store/store';
import BackofficePageContainer from '../components/PAGES/Backoffice/BackofficePageContainer';
import React from 'react';

const Office = () => {
  const { t: tClient } = useTranslation('clientoffice');
  const { t: tPerformer } = useTranslation('backoffice');
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isUserPerformer = userRole === 'ROLE_PERFORMER';
  const t = isUserPerformer ? tPerformer : tClient;

  return (
    <>
      <Head>
        <title>{t('personal-account')} | IQManager</title>
        <meta name="description" content={t('seoDesc')} />
      </Head>
      {isUserPerformer ? (
        <BackofficePageContainer />
      ) : (
        <ClientOfficePageContainer />
      )}
    </>
  );
};

export default Office;

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale as string, [
        'common',
        'header',
        'footer',
        'sidebar',
        'modals',
        'clientoffice',
        'backoffice',
      ])),
    },
  };
};
