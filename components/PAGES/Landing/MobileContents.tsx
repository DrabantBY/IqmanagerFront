import { useTranslation } from "next-i18next";
import React from "react";
import SearchBar from "../../UI/SearchBar.tsx/SearchBar";
import ContactUsBtn from "./Components/ContactUsBtn";

const MobileContents = () => {
  const { t } = useTranslation("landing");
  return (
    <>
      <h2 className="mt-8 md:hidden text-2xl font-medium leading-7">
        {t("heading-mobile")}
      </h2>
      <div className="mt-4 mb-8 md:hidden">
        <SearchBar />
      </div>
      <div className="block md:hidden mt-0 mb-8 w-full">
        <div className="w-fit mx-auto">
          <ContactUsBtn />
        </div>
      </div>
    </>
  );
};

export default MobileContents;
