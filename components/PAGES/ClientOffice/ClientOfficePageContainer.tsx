import { useRouter } from 'next/router';

import { useWait } from '../../../hooks/useWait';

import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import FavoritesContainer from './FavoritesSection/FavoritesContainer/FavoritesContainer';
import UserDataPanel from './UserDataPanel/UserDataPanel';
import { selectUserLogged } from '@common/redux';
import { useAppSelector } from 'store/store';

const ClientOfficePageContainer = () => {
  const logged = useAppSelector(selectUserLogged);

  const { push } = useRouter();

  const panels: Panel[] = [
    {
      title: 'Мои данные',
      component: <UserDataPanel />,
      query: 'personal',
    },
    // {
    //   title: 'Избранное',
    //   component: <FavoritesContainer />,
    //   query: 'favorites',
    // },
  ];

  const { wait } = useWait();

  if (!logged && !wait) {
    push('/');
  }

  return (
    <div className="w-full animate-fadein max-w-8xl mx-auto h-auto min-h-[500px] relative mb-32">
      <h1 className="pageTitle">Личный кабинет</h1>
      {logged && !wait && (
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
