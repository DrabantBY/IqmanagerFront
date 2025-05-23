//seo ok
//loc ok

import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '../components/UI/PageHeader';
import fallbackBase64Img from '../utils/fallbackBase64Img';

const Clients = () => {
  const { t } = useTranslation('clients');

  return (
    <>
      <Head>
        <title>{t('clients-header')} | IQManager</title>
        <meta name="description" content={t('seoDesc')} />
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title={t('clients-header')}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="clients__container">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(98px,1fr))] gap-3 md:gap-6 items-center">
              {data.map((item) => (
                <Link
                  key={`logo-${item.altText}`}
                  href={item.link}
                  target="_blank"
                  className="relative flex justify-center items-center min-w-[98px] min-h-[58px] aspect-[98/58] bg-white rounded-iqXS md:rounded-iqL"
                >
                  <Image
                    blurDataURL={fallbackBase64Img}
                    alt={item.altText}
                    layout="fill"
                    objectFit="none"
                    objectPosition={'center'}
                    src={`${item.img}`}
                    // src={`${CLIENT_SERVER_BASE}/api/getResources?key=${item.img}`}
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

export default Clients;
const data: {
  link: string;
  altText: string;
  img: string;
}[] = [
  {
    link: 'https://www.fesco.ru/ru/',
    altText: 'FESCO client',
    img: '/assets/partners/Logo_FESCO.jpg',
  },
  {
    link: 'https://kassir.ru/',
    altText: 'Кассир.ру client',
    img: '/assets/partners/logotip-kassir-ru.jpg',
  },
  {
    link: 'https://hk-kapitan.com/',
    altText: 'ХК Капитан client',
    img: '/assets/partners/hk-kapitan.jpg',
  },
];

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'clients',
    ])),
  },
});
