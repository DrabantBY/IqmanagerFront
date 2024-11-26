import { useTranslation } from "next-i18next";
import React from "react";
import { useSelector } from "react-redux";
import { useWait } from "../../../hooks/useWait";
import { AppState } from "../../../store/store";
import LoginForm from "../../Modal/Auth/LoginForm/LoginForm";
import ResetPassword from "../../Modal/Auth/ResetPassword/ResetPassword";
import LoaderAbsolute from "../../UI/Loaders/LoaderAbsolute";
import PageHeader from "../../UI/PageHeader";
import TabsContainer from "../../UI/TabsContainer/TabsContainer";
import UserDataPanel from "./UserDataPanel/UserDataPanel";

const ClientOfficePageContainer = () => {
  const headerData = useSelector((state: AppState) => state.header);
  const isLoggedIn = headerData.isLoggedIn;
  const { t } = useTranslation("clientoffice");
  const panels = [
    {
      title: t("my-data"),
      component: (
        <div className="w-fit md:py-4 md:mt-16 mx-auto sm:p-6 md:rounded-xl md:px-10 md:bg-white md:shadow-md md:shadow-slate-100">
          <UserDataPanel />
        </div>
      ),
    },
    {
      title: t("pass-change"),
      component: (
        <div className="w-fit md:py-4 md:mt-16 mx-auto sm:p-6 md:rounded-xl md:px-10 md:bg-white md:shadow-md md:shadow-slate-100">
          <h3 className="mb-6 mt-6 text-xl font-medium w-fit mx-auto">
            {t("pass-change")}
          </h3>
          <ResetPassword showHeader={false} showFooter={false} />
        </div>
      ),
    },
  ];

  const { wait } = useWait();
  return (
    <div className="w-full max-w-8xl mx-auto h-auto min-h-[500px] relative mb-32  ">
      {isLoggedIn && !wait && !headerData.loading && (
        <>
          <PageHeader title={t("personal-account")}></PageHeader>
          <TabsContainer panels={panels} />
        </>
      )}
      {!isLoggedIn && !wait && !headerData.loading && (
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <div className="sm:bg-white p-2 sm:py-8 sm:px-14 lg:px-20 sm:shadow-md rounded-xl sm:mt-32">
            <LoginForm />
          </div>
        </div>
      )}
      {(headerData.loading || wait) && (
        <LoaderAbsolute size="lg" borderColor="border-slate-200" />
      )}
    </div>
  );
};

export default ClientOfficePageContainer;
