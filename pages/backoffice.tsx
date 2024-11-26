//seo ok
//loc ok

import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import React from "react";
import BackofficePageContainer from "../components/PAGES/Backoffice/BackofficePageContainer";

const Backoffice = () => {
  const { t } = useTranslation("backoffice");
  return (
    <>
      <Head>
        <title>{t("header")} | IQManager</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <BackofficePageContainer />
    </>
  );
};

export default Backoffice;

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale as string, [
        "common",
        "header",
        "footer",
        "sidebar",
        "modals",
        "backoffice",
      ])),
    },
  };
};
