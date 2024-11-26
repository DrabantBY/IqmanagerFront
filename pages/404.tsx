//loc ok
//seo ok

import Link from "next/link";
import ErrorContainer from "../components/UI/Errors/ErrorContainer";
import { CogIcon } from "@heroicons/react/outline";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import { useTranslation } from "next-i18next";

const Custom404 = () => {
  const { t } = useTranslation("404");
  return (
    <>
      <Head>
        <title>{t("notFound")}</title>
        <meta name="description" />
      </Head>
      <ErrorContainer
        title={t("notFound")}
        icon={<CogIcon />}
        button={
          <Link href={"/"} passHref>
            <button className="btn-primary">{t("toMainPage")}</button>
          </Link>
        }
      ></ErrorContainer>
    </>
  );
};

export default Custom404;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      "common",
      "header",
      "footer",
      "sidebar",
      "modals",
      "404",
    ])),
  },
});
