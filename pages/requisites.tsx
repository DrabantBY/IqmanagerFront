//loc ok
//seo ok

import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import Markdown from "markdown-to-jsx";
import fs from "fs";
import PageHeader from "../components/UI/PageHeader";
import FooterPageNavbar from "../components/PAGES/FooterPages/FooterPageNavbar";
import Head from "next/head";

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/requisites/requisites.mdx`,
      "utf-8"
    );
  } catch (error) {
    markdown = "";
  }

  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "common",
        "header",
        "footer",
        "sidebar",
        "modals",
        "requisites",
      ])),
      markdown: JSON.stringify(markdown),
    },
  };
};

const Requisites = (props: { markdown: string }) => {
  const { t } = useTranslation("requisites");

  return (
    <>
      <Head>
        <title>{t("seoTitle")}</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="flex  flex-col  w-full max-w-8xl  mb-32">
        <PageHeader title={t("requisites-header")}></PageHeader>
        <FooterPageNavbar />

        <Markdown
          options={{
            overrides: {
              table: {
                props: {
                  className:
                    "max-w-full border-b last-of-type:border-none sm:max-w-[100ch] overflow-hidden",
                },
              },
              td: {
                props: {
                  className:
                    "flex items-center  sm:items-start first:font-medium py-2 sm:py-3 sm:w-1/2 px-4 h-full min-h-[64px]  ",
                },
              },
              tr: {
                props: {
                  className:
                    "flex flex-col py-1 sm:py-0 h-full sm:flex-row odd:bg-slate-100 ",
                },
              },
            },
          }}
        >
          {JSON.parse(props.markdown)}
        </Markdown>
      </div>
    </>
  );
};

export default Requisites;
