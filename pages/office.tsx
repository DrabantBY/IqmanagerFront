import { GetServerSideProps } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import ClientOfficePageContainer from '../components/PAGES/ClientOffice/ClientOfficePageContainer';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../store/store';
import BackofficePageContainer from '../components/PAGES/Backoffice/BackofficePageContainer';
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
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

        {isCalendar ? (
          <>
            <title>IQКалендарь</title>
            <link
              rel="icon"
              sizes="16x16 32x32 64x64"
              href="/calendar-icon-180.ico"
            />
            <link
              rel="apple-touch-icon"
              type="image/png"
              sizes="180x180"
              href="/calendar-icon-180.png"
              key="calendar-180"
            />
            <link
              rel="apple-touch-icon"
              type="image/png"
              sizes="152x152"
              href="/calendar-icon-152.png"
              key="calendar-152"
            />
            <link
              rel="apple-touch-icon"
              type="image/png"
              sizes="120x120"
              href="/calendar-icon-120.png"
              key="calendar-120"
            />
            <link
              rel="apple-touch-icon"
              type="image/png"
              sizes="76x76"
              href="/calendar-icon-76.png"
              key="calendar-76"
            />
          </>
        ) : (
          <>
            <title>{`Личный кабинет | IQManager`}</title>
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href="/favicon-180.png"
              key="default-180"
            />
            <link
              rel="apple-touch-icon"
              sizes="152x152"
              href="/favicon-152.png"
              key="default-152"
            />
            <link
              rel="apple-touch-icon"
              sizes="120x120"
              href="/favicon-120.png"
              key="default-120"
            />
            <link
              rel="apple-touch-icon"
              sizes="76x76"
              href="/favicon-76.png"
              key="default-76"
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
