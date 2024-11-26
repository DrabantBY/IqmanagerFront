//loc ok
//seo ok

import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Markdown from "markdown-to-jsx";
import AspectImage from "../components/UI/Images/AspectImage";
import fs from "fs";
import PageHeader from "../components/UI/PageHeader";
import { useState } from "react";
import FooterPageNavbar from "../components/PAGES/FooterPages/FooterPageNavbar";
import Head from "next/head";

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/project-history/project-history.mdx`,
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
        "project-history",
      ])),
      markdown: JSON.stringify(markdown),
    },
  };
};

const AboutUs = (props: { markdown: string }) => {
  const { t } = useTranslation("project-history");
  const [iFrameLoaded, setIFrameLoaded] = useState(false);
  return (
    <>
      <Head>
        {/* <title>{t("project-history-header")} | IQManager</title> */}
        <title>{t("seoTitle")}</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="flex flex-col w-full max-w-8xl mb-32">
        <PageHeader title={t("project-history-header")}></PageHeader>
        <FooterPageNavbar />

        <div className="mb-8">
          <div className="max-w-3xl h-full w-full">
            <AspectImage heightAspect={9} widthAspect={16}>
              <iframe
                onLoad={() => {
                  setIFrameLoaded(true);
                }}
                className={`w-full h-full bg-slate-100  overflow-hidden rounded-lg ${
                  iFrameLoaded ? "" : "animate-pulse"
                }`}
                src="https://www.youtube.com/embed/cfiZyG8SNEI"
                placeholder={`/assets/dummyAssets/post0.jpg`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </AspectImage>
          </div>
        </div>
        <Markdown
          options={{
            overrides: {
              h2: {
                props: {
                  className: "subheader font-medium",
                },
              },
              p: {
                props: {
                  className: "mb-3 text-justify max-w-[100ch]",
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
    </>
  );
};

export default AboutUs;
