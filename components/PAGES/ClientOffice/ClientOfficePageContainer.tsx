import { useRouter } from 'next/router';
import React from 'react';
import { useSelector } from 'react-redux';
import { useWait } from '../../../hooks/useWait';
import { AppState } from '../../../store/store';
import ResetPassword from '../../Modal/Auth/ResetPassword/ResetPassword';
import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import FavoritesContainer from './FavoritesSection/FavoritesContainer/FavoritesContainer';
import UserDataPanel from './UserDataPanel/UserDataPanel';

const ClientOfficePageContainer = () => {
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const isloading = useSelector((state: AppState) => state.header.loading);
  const { push } = useRouter();

  const panels: Panel[] = [
    {
      title: 'Мои данные',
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
          <h3 className="mb-6 mt-6 boldText">Изменение пароля</h3>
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
      <h1 className="pageTitle">Личный кабинет</h1>
      {isLoggedIn && !wait && !isloading && (
        <>
          <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
            <div className="office__container">
              <TabsContainer panels={panels} />
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default ClientOfficePageContainer;
