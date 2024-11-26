//seo ok
//loc ok

import Markdown from "markdown-to-jsx";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React from "react";
import fs from "fs";
import PageHeader from "../components/UI/PageHeader";
import Head from "next/head";

const PaymentDescription = (props: { markdown: string }) => {
  const { t } = useTranslation("payment-description");

  return (
    <>
      <Head>
        <title>{t("seoTitle")}</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="flex flex-col w-full max-w-8xl mb-32">
        <PageHeader title={t("payment-description-header")}></PageHeader>

        <div className="max-w-[100ch]">
          <Markdown
            options={{
              overrides: {
                h2: {
                  props: {
                    className:
                      "text-2xl my-6 text-justify font-medium leading-10",
                  },
                },
                p: {
                  props: {
                    className: "mb-3 text-justify",
                  },
                },
                a: {
                  props: {
                    className: "text-sky-500 hover:text-sky-700",
                  },
                },
                ul: {
                  props: {
                    className: "list-disc mb-3",
                  },
                },
                li: {
                  props: {
                    className: "ml-6 text-justify",
                  },
                },
              },
            }}
          >
            {JSON.parse(props.markdown)}
          </Markdown>
        </div>
      </div>
    </>
  );
};

export default PaymentDescription;

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/payment-description/payment-description.mdx`,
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
        "payment-description",
      ])),
      markdown: JSON.stringify(markdown),
    },
  };
};
