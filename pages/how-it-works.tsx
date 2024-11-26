//seo ok
//loc ok

import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React from "react";
import WorkInProgress from "../components/UI/Errors/WorkInProgress";
import Head from "next/head";
import { useTranslation } from "next-i18next";
import PageHeader from "../components/UI/PageHeader";

const HowItWorks = () => {
  const { t } = useTranslation("how-it-works");
  return (
    <>
      <Head>
        <title>{t("seoTitle")}</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="w-full max-w-8xl">
        <PageHeader title={t("how-it-works-header")}></PageHeader>
        <WorkInProgress />
      </div>
    </>
  );
};

export default HowItWorks;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      "common",
      "header",
      "footer",
      "sidebar",
      "modals",
      "how-it-works",
    ])),
  },
});
