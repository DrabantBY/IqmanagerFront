//seo ok
//loc ok

import Markdown from "markdown-to-jsx";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import fs from "fs";
import GoogleMap from "../components/GoogleMap/GoogleMap";
import PageHeader from "../components/UI/PageHeader";
import FooterPageNavbar from "../components/PAGES/FooterPages/FooterPageNavbar";
import Head from "next/head";

const officeCoords = {
  lat: 55.71417118613715,
  lng: 37.66921307205599,
};

const Contacts = (props: {
  phonesMarkdown: string;
  bottomInfoMarkdown: string;
}) => {
  const { t } = useTranslation("contacts");

  return (
    <>
      <Head>
        <title>{t("seoTitle")}</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="flex  flex-col w-full max-w-8xl mb-32">
        <PageHeader title={t("contacts-header")}></PageHeader>
        <FooterPageNavbar />

        {/*  */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 mb-8">
          <div className="flex flex-col lg:col-span-7 justify-between mb-8 lg:mb-0">
            <div className="w-full h-full min-h-[400px]  mb-8 rounded overflow-hidden">
              <GoogleMap mode="POINT" exactPointCoords={officeCoords} />
            </div>
            <span className="text-slate-500">{t("address")}</span>
          </div>

          <div className="flex lg:col-span-5 flex-col justify-between">
            <Markdown
              options={{
                overrides: {
                  h3: {
                    props: {
                      className: "text-xl font-medium mb-5",
                    },
                  },
                  table: {
                    props: {
                      className: "max-w-[100ch] h-fit rounded overflow-hidden",
                    },
                  },
                  td: {
                    props: {
                      className:
                        "align-top py-3 px-4 h-full min-h-[64px] first:text-slate-500",
                    },
                  },
                  tr: {
                    props: {
                      className: "group ",
                    },
                  },
                },
              }}
            >
              {JSON.parse(props.phonesMarkdown)}
            </Markdown>
          </div>
        </div>

        <Markdown
          options={{
            overrides: {
              h3: {
                props: {
                  className: "text-xl font-medium mb-4",
                },
              },
              ul: {
                props: {
                  className: "list-disc",
                },
              },
              li: {
                props: {
                  className: "ml-8",
                },
              },
              p: {
                props: {
                  className: "mt-4 w-full text-justify",
                },
              },
            },
          }}
        >
          {JSON.parse(props.bottomInfoMarkdown)}
        </Markdown>
      </div>
    </>
  );
};

export default Contacts;

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let phonesMarkdown;
  let bottomInfoMarkdown;

  try {
    phonesMarkdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/contacts/phone-info-markdown.mdx`,
      "utf-8"
    );
  } catch (error) {
    phonesMarkdown = "";
  }
  try {
    bottomInfoMarkdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/contacts/bottom-info-markdown.mdx`,
      "utf-8"
    );
  } catch (error) {
    bottomInfoMarkdown = "";
  }

  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "common",
        "header",
        "footer",
        "sidebar",
        "modals",
        "contacts",
      ])),
      phonesMarkdown: JSON.stringify(phonesMarkdown),
      bottomInfoMarkdown: JSON.stringify(bottomInfoMarkdown),
    },
  };
};
