import { GetServerSideProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import ClientOfficePageContainer from '../components/PAGES/ClientOffice/ClientOfficePageContainer';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../store/store';
import BackofficePageContainer from '../components/PAGES/Backoffice/BackofficePageContainer';
import React, { useEffect } from 'react';
import { toggleModalOff, toggleModalOn } from '../store/Modal/modalSlice';
import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import { useDeviceDetect } from '../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { LoaderMain } from '../components/UI/Loaders/LoaderMain';

interface OfficeProps {
  isCalendar: boolean;
}

const Office = ({ isCalendar }: OfficeProps) => {
  const { t: tClient } = useTranslation('clientoffice');
  const { t: tPerformer } = useTranslation('backoffice');
  const dispatch = useDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const isLoading = useSelector((state: AppState) => state.header.loading);
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isUserPerformer = userRole === 'ROLE_PERFORMER';
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const t = isUserPerformer ? tPerformer : tClient;

  useEffect(() => {
    if (isLoggedIn) {
      sessionStorage.setItem('sessionLoggedIn', 'true');
    }

    if (isCalendar && !isLoggedIn) {
      const justLoggedOut = sessionStorage.getItem('justLoggedOut');
      const sessionLoggedIn = sessionStorage.getItem('sessionLoggedIn');

      if (justLoggedOut !== 'true' && sessionLoggedIn !== 'true') {
        if (isMobile) {
          dispatch(toggleModalOff());
          setDrawerChildren('LOGIN');
          setIsDrawerOpen(true);
        } else {
          dispatch(toggleModalOn('LOGIN'));
        }
        sessionStorage.setItem(
          'redirectAfterLogin',
          '/office?section=calendar',
        );
      } else {
        sessionStorage.removeItem('justLoggedOut');
      }
    }
  }, [
    isCalendar,
    isLoggedIn,
    dispatch,
    isMobile,
    setIsDrawerOpen,
    setDrawerChildren,
  ]);

  if (isLoading) {
    return <LoaderMain />;
  }

  return (
    <>
      <Head>
        <meta name="description" content={t('seoDesc')} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        {isCalendar && (
            <link rel="manifest" href="/manifest-calendar.json" key="site-manifest"/>
          )}
        {!isCalendar && (
            <link rel="manifest" href="/site.webmanifest" key="site-manifest"/>
        )}
        {isCalendar ? (
          <>
            <title>IQКалендарь</title>
            <meta name="apple-mobile-web-app-title" content="IQКалендарь" />
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href="/apple-touch-icon.png"
            />
          </>
        ) : (
          <>
            <title>{`Личный кабинет | IQManager`}</title>
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href="/apple-touch-icon.png"
            />
          </>
        )}
      </Head>

      {!isLoggedIn && isCalendar ? (
        <ErrorContainer title="Для просмотра календаря требуется авторизация" />
      ) : isUserPerformer ? (
        <BackofficePageContainer />
      ) : (
        <ClientOfficePageContainer />
      )}
    </>
  );
};

export default Office;

export const getServerSideProps: GetServerSideProps = async ({
  req,
  res,
  locale,
  query,
}) => {
  const isCalendar = query.section === 'calendar';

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
