// loc OK
// seo OK

import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import TabletPlusContents from "../components/PAGES/Landing/TabletPlusContents";
import MobileContents from "../components/PAGES/Landing/MobileContents";
import SearchbarCategoriesContainer from "../components/UI/SearchbarCategoriesContainer/SearchbarCategoriesContainer";
import Head from "next/head";
import { useTranslation } from "next-i18next";
import CategoriesGrid from "../components/UI/CategoriesGrid/CategoriesGrid";

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale as string, [
        "common",
        "landing",
        "header",
        "footer",
        "sidebar",
        "modals",
      ])),
    },
  };
};

const Home = () => {
  const { t } = useTranslation("landing");
  return (
    <>
      <Head>
        <title>{`IQManager | ${t("seoTitle")}`}</title>
        <meta name="description" content={`${t("seoDesc")}`} />
      </Head>
      <div className="max-w-5xl mx-auto w-full  h-auto mb-32 overflow-hidden ">
        <TabletPlusContents />
        <MobileContents />
        <CategoriesGrid containerStyles="mt-8 md:mt-20" />
      </div>
    </>
  );
};

export default Home;
