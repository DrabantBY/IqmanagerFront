import Head from 'next/head';

import type { GetServerSideProps } from 'next';

import { useEffect } from 'react';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { selectUserLogged, selectUserRole } from '@common/redux';
import { useScreenSize } from '@common/hooks';

import { toggleModalOff, toggleModalOn } from 'store/Modal/modalSlice';
import { useAppSelector, useAppDispatch } from 'store/store';

import ClientOfficePageContainer from '../components/PAGES/ClientOffice/ClientOfficePageContainer';
import BackofficePageContainer from '../components/PAGES/Backoffice/BackofficePageContainer';
import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import { useAvatarDrawerActions } from '../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

interface OfficeProps {
  isCalendar: boolean;
}

const Office = ({ isCalendar }: OfficeProps) => {
  const role = useAppSelector(selectUserRole);
  const logged = useAppSelector(selectUserLogged);
  const dispatch = useAppDispatch();
  const isMobile = useScreenSize();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const content =
    role === ROLE_TYPE_ENUM.PERFORMER
      ? 'Личный кабинет исполнителя IQManager'
      : 'Личный кабинет клиента IQManager';

  useEffect(() => {
    if (isCalendar && !logged) {
      if (isMobile) {
        dispatch(toggleModalOff());
        setDrawerChildren('LOGIN');
        setIsDrawerOpen(true);
      } else {
        dispatch(toggleModalOn('LOGIN'));
      }
    }
  }, [
    isCalendar,
    logged,
    dispatch,
    isMobile,
    setIsDrawerOpen,
    setDrawerChildren,
  ]);

  return (
    <>
      <Head>
        <meta name="description" content={content} />
        <meta name="mobile-web-app-capable" content="yes" />
        {isCalendar ? (
          <>
            <title>IQ Календарь</title>
            <meta name="mobile-web-app-title" content="IQКалендарь" />
          </>
        ) : (
          <>
            <title>Личный кабинет | IQ Manager</title>
            <meta
              name="mobile-web-app-title"
              content="Личный кабинет | IQ Manager"
            />
          </>
        )}
      </Head>

      {!logged && isCalendar ? (
        <ErrorContainer title="Для просмотра календаря требуется авторизация" />
      ) : role === ROLE_TYPE_ENUM.PERFORMER ? (
        <BackofficePageContainer />
      ) : (
        <ClientOfficePageContainer />
      )}
    </>
  );
};

export default Office;

export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  const isCalendar = query.section === 'calendar';

  return {
    props: {
      isCalendar,
    },
  };
};
