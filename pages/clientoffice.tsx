//seo ok
//loc ok

import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import ClientOfficePageContainer from "../components/PAGES/ClientOffice/ClientOfficePageContainer";

const ClientOffice = () => {
  const { t } = useTranslation("clientoffice");
  return (
    <>
      <Head>
        <title>{t("personal-account")} | IQManager</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <ClientOfficePageContainer />
    </>
  );
};

export default ClientOffice;

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale as string, [
        "common",
        "header",
        "footer",
        "sidebar",
        "modals",
        "clientoffice",
      ])),
    },
  };
};
