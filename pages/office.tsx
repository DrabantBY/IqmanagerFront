import { GetServerSideProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import ClientOfficePageContainer from '../components/PAGES/ClientOffice/ClientOfficePageContainer';
import { useSelector } from 'react-redux';
import { AppState } from '../store/store';
import BackofficePageContainer from '../components/PAGES/Backoffice/BackofficePageContainer';
import React from 'react';

type OfficeProps = {
  isCalendar: boolean;
};

const Office = ({ isCalendar }: OfficeProps) => {
  const { t: tClient } = useTranslation('clientoffice');
  const { t: tPerformer } = useTranslation('backoffice');
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isUserPerformer = userRole === 'ROLE_PERFORMER';
  const t = isUserPerformer ? tPerformer : tClient;

  return (
    <>
      <Head>
        <meta name="description" content={t('seoDesc')} />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="apple-mobile-web-app-capable" content="yes" />

        {isCalendar ? (
          <>
            <title>IQКалендарь</title>
            <link rel="apple-touch-icon" sizes="180x180" href="/calendar-icon-180.png" />
            <link rel="apple-touch-icon" sizes="152x152" href="/calendar-icon-152.png" />
            <link rel="apple-touch-icon" sizes="120x120" href="/calendar-icon-120.png" />
            <link rel="apple-touch-icon" sizes="76x76" href="/calendar-icon-76.png" />
          </>
        ) : (
          <>
            <title>{`Личный кабинет | IQManager`}</title>
            <link rel="apple-touch-icon" sizes="180x180" href="/favicon-180.png" />
            <link rel="apple-touch-icon" sizes="152x152" href="/favicon-152.png" />
            <link rel="apple-touch-icon" sizes="120x120" href="/favicon-120.png" />
            <link rel="apple-touch-icon" sizes="76x76" href="/favicon-76.png" />
          </>
        )}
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

export const getServerSideProps: GetServerSideProps = async ({ req, res, locale, query }) => {
  const isCalendar = query.section === 'calendar';

  if (isCalendar) {
    res.setHeader('Set-Cookie', 'isCalendarRedirect=true; Path=/; Max-Age=60; HttpOnly');
  }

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
      isCalendar,
    },
  };
};
