//loc ok
//seo ok

import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import React from "react";
import WorkInProgress from "../components/UI/Errors/WorkInProgress";
import PageHeader from "../components/UI/PageHeader";

const HowItWorksPerformer = () => {
  const { t } = useTranslation("how-it-works-performer");
  return (
    <>
      <Head>
        <title>{t("seoTitle")}</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="w-full max-w-8xl">
        <PageHeader title={t("how-it-works-performer-header")}></PageHeader>
        <WorkInProgress />
      </div>
    </>
  );
};

export default HowItWorksPerformer;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      "common",
      "header",
      "footer",
      "sidebar",
      "modals",
      "how-it-works-performer",
    ])),
  },
});
