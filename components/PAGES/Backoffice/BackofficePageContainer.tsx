import React from 'react';
import PageHeader from '../../UI/PageHeader';
import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import PersonalSection from './Sections/PersonalSection/PersonalSection';
import AuthSection from './Sections/AuthSection/AuthSection';
import CalendarSection from './Sections/CalendarSection/CalendarSection';
import ContractsSection from './Sections/ContractsSection/ContractsSection';
import OrdersSection from './Sections/OrdersSection/OrdersSection';
import PostsSection from './Sections/PostsSection/ui/PostsSection';

const BackofficePageContainer = () => {
  const panels: Panel[] = [
    {
      title: 'Личные данные',
      component: <PersonalSection />,
      query: 'personal',
    },
    { title: 'Договоры', component: <ContractsSection />, query: 'contracts' },
    {
      title: 'Объявления',
      component: <PostsSection />,
      query: 'advertisements',
    },
    { title: 'Календарь', component: <CalendarSection />, query: 'calendar' },
    { title: 'Заказы', component: <OrdersSection />, query: 'orders' },
    {
      title: 'Настройки доступа',
      component: <AuthSection />,
      query: 'settings',
    },
  ];
  return (
    <div className="animate-fadein">
      <PageHeader title="Кабинет исполнителя"></PageHeader>
      <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
        <div className="office__container">
          <TabsContainer panels={panels} />
        </div>
      </section>
    </div>
  );
};

export default BackofficePageContainer;
