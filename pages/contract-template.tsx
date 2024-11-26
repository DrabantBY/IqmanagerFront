//loc ok
//seo ok

import { DocumentDownloadIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import React from "react";
import PageHeader from "../components/UI/PageHeader";

const ContractTemplate = () => {
  const { t } = useTranslation("contract-template");

  const documents = [
    {
      name: t("agentContract"),
      link: "/assets/documentsWebsite/Агентский_Договор_пуб_аферта.doc",
    },
    {
      name: t("rentContract"),
      link: "/assets/documentsWebsite/Договор_аренды_недвижимости_iqmanager.docx",
    },
  ];
  return (
    <>
      <Head>
        <title>{t("contract-template-header")} | IQManager</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="flex w-full h-auto flex-col max-w-8xl mx-auto">
        <PageHeader title={t("contract-template-header")} />
        <div className="bg-white w-full  p-16 shadow-sm rounded-md flex flex-wrap">
          {documents.map((doc, index) => (
            <a
              href={doc.link}
              // target="_blanc"
              rel="noreferrer"
              key={`document-${index}`}
              className="flex flex-col items-center mr-6 transition-colors hover:bg-slate-50 p-4 rounded cursor-pointer group"
            >
              <DocumentDownloadIcon className="h-16 w-16 mb-2 transition-colors text-slate-400/80 group-hover:text-slate-400" />
              <div>{doc.name}</div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default ContractTemplate;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      "common",
      "header",
      "footer",
      "sidebar",
      "modals",
      "contract-template",
    ])),
  },
});
