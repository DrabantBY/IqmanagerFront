import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React from 'react';
import { useSelector } from 'react-redux';
import { useWait } from '../../../hooks/useWait';
import { AppState } from '../../../store/store';
import ResetPassword from '../../Modal/Auth/ResetPassword/ResetPassword';
import { LoaderMain } from '../../UI/Loaders/LoaderMain';
import PageHeader from '../../UI/PageHeader';
import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import FavoritesContainer from './FavoritesSection/FavoritesContainer/FavoritesContainer';
import UserDataPanel from './UserDataPanel/UserDataPanel';

const ClientOfficePageContainer = () => {
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const isloading = useSelector((state: AppState) => state.header.loading);
  const { push } = useRouter();

  const { t } = useTranslation('clientoffice');
  const panels: Panel[] = [
    {
      title: t('my-data'),
      component: (
        // <div className="w-fit md:py-4 md:mt-16 mx-auto sm:p-6 md:rounded-xl md:px-10 md:bg-white md:shadow ">
        <UserDataPanel />
        // </div>
      ),
      query: 'personal',
    },
    {
      title: 'Избранное',
      component: <FavoritesContainer />,
      query: 'favorites',
    },
    {
      title: 'Настройки доступа',
      component: (
        <div className="animate-fadein flex flex-col items-center bg-white md:w-1/2 sm:w-full mx-auto py-4 md:px-0 sm:px-2 rounded-iqXS relative">
          <h3 className="mb-6 mt-6 boldText">{t('pass-change')}</h3>
          <ResetPassword
            showHeader={false}
            showFooter={false}
            showCloseIcon={false}
          />
        </div>
      ),
      query: 'settings',
    },
  ];

  const { wait } = useWait();

  if (!isLoggedIn && !wait && !isloading) {
    push('/');
  }

  return (
    <div className="w-full animate-fadein max-w-8xl mx-auto h-auto min-h-[500px] relative mb-32">
      {isLoggedIn && !wait && !isloading && (
        <>
          <PageHeader title={t('personal-account')}></PageHeader>
          <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
            <div className="office__container">
              <TabsContainer panels={panels} />
            </div>
          </section>
        </>
      )}
      {/* //TODO нужно либо добавить крестик к формам (а не модалке) или же вообще здеьс не логин форм, а редерект какой-то на главную */}
      {/* {!isLoggedIn && !wait && !isloading && (
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <div className="sm:bg-white p-2 sm:py-8 sm:px-14 lg:px-20 sm:shadow-md rounded-xl sm:mt-32">
            <LoginForm />
          </div>
        </div>
      )} */}
      {(isloading || wait) && <LoaderMain />}
    </div>
  );
};

export default ClientOfficePageContainer;
