//seo ok
//loc ok

import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import FooterPageNavbar from "../components/PAGES/FooterPages/FooterPageNavbar";
import PageHeader from "../components/UI/PageHeader";
import fallbackBase64Img from "../utils/fallbackBase64Img";

const Clients = () => {
  const { t } = useTranslation("clients");
  return (
    <>
      <Head>
        <title>{t("clients-header")} | IQManager</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      <div className="flex flex-col w-full max-w-8xl mb-32">
        <PageHeader title={t("clients-header")}></PageHeader>
        <FooterPageNavbar />

        <div className="grid grid-cols-1 md:grid-cols-3 items-center p-8 bg-white rounded-lg shadow">
          {data.map((item) => (
            <Link key={`logo-${item.altText}`} href={item.link}>
              <a
                target="_blank"
                className="relative h-64 w-48 place-self-center"
              >
                <Image
                  blurDataURL={fallbackBase64Img}
                  alt={item.altText}
                  layout="fill"
                  objectFit="contain"
                  src={`${item.img}`}
                  // src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/getResources?key=${item.img}`}
                />
              </a>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Clients;
const data: {
  link: string;
  altText: string;
  img: string;
}[] = [
  {
    link: "https://www.fesco.ru/ru/",
    altText: "FESCO client",
    img: "/assets/partners/Logo_FESCO.jpg",
  },
  {
    link: "https://kassir.ru/",
    altText: "Кассир.ру client",
    img: "/assets/partners/logotip-kassir-ru.jpg",
  },
  {
    link: "https://hk-kapitan.com/",
    altText: "ХК Капитан client",
    img: "/assets/partners/hk-kapitan.jpg",
  },
];

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      "common",
      "header",
      "footer",
      "sidebar",
      "modals",
      "clients",
    ])),
  },
});
