//loc ok
//seo ok

import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '../components/UI/PageHeader';
import fallbackBase64Img from '../utils/fallbackBase64Img';

const Partners = () => {
  const { t } = useTranslation('partners');
  return (
    <>
      <Head>
        <title>{t('partners-header')} | IQManager</title>
        <meta name="description" content={t('seoDesc')} />
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title={t('partners-header')}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="partners__container">
            <div className="grid grid-cols-1 md:grid-cols-3 items-center p-8 bg-white rounded-lg shadow">
              {data.map((item) => (
                <Link
                  key={`partner-logo-${item.altText}`}
                  href={item.link}
                  target="_blank"
                  className="relative h-64 w-48 place-self-center"
                >
                  <Image
                    blurDataURL={fallbackBase64Img}
                    placeholder="blur"
                    alt={item.altText}
                    layout="fill"
                    objectFit="contain"
                    src={`${item.img}`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Partners;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'partners',
    ])),
  },
});

const data: {
  link: string;
  altText: string;
  img: string;
}[] = [
  {
    link: 'https://дц-соколинка.рф/',
    altText: 'Соколинка partner',
    img: '/assets/partners/dc_sokolinka.jpg',
  },
  {
    link: 'https://vostizm.ru/',
    altText: 'Восточное Измайлово partner',
    img: '/assets/partners/vostochnoe_izmailovo.jpg',
  },
  {
    link: 'https://hk-kapitan.com/',
    altText: 'ХК Капитан partner',
    img: '/assets/partners/hk-kapitan.jpg',
  },
];
