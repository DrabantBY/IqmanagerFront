import React from "react";
import PageHeader from "../../UI/PageHeader";
import TabsContainer from "../../UI/TabsContainer/TabsContainer";
import PersonalSection from "./Sections/PersonalSection/PersonalSection";
import AuthSection from "./Sections/AuthSection/AuthSection";
import CalendarSection from "./Sections/CalendarSection/CalendarSection";
import ContractsSection from "./Sections/ContractsSection/ContractsSection";
import OrdersSection from "./Sections/OrdersSection/OrdersSection";
import PostsSection from "./Sections/PostsSection/PostsSection";

const BackofficePageContainer = () => {
  const panels: {
    title: string;
    component: JSX.Element;
  }[] = [
    { title: "Личные данные", component: <PersonalSection /> },
    { title: "Договоры", component: <ContractsSection /> },
    { title: "Объявления", component: <PostsSection /> },
    { title: "Календарь", component: <CalendarSection /> },
    { title: "Заказы", component: <OrdersSection /> },
    { title: "Настройки доступа", component: <AuthSection /> },
  ];
  return (
    <div className="w-full max-w-8xl mx-auto">
      <PageHeader title="Кабинет исполнителя"></PageHeader>
      <TabsContainer panels={panels} />
    </div>
  );
};

export default BackofficePageContainer;
