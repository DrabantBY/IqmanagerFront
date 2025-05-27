import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import Image from 'next/image';
import fallbackBase64Img from '../utils/fallbackBase64Img';
import { useState, useRef } from 'react';
import clsx from 'clsx';
import { useDeviceDetect } from 'hooks/useDeviceDetect';

const MOBILE_CARDS_AMOUNT = 12;

const Clients = () => {
  const { t } = useTranslation('clients');
  const isMobile = useDeviceDetect();
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const toggleShowAll = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (!next && sectionRef.current) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return next;
    });
  };

  const displayedClients = !showAll ? data.slice(0, MOBILE_CARDS_AMOUNT) : data;

  return (
    <>
      <Head>
        <title>{t('clients-header')} | IQManager</title>
        <meta name="description" content={t('seoDesc')} />
      </Head>
      <div className="animate-fadein my-[40px]">
        <section
          ref={sectionRef}
          className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]"
        >
          <div
            className="
              bg-iqLightBlueColor rounded-iqL
              w-full max-w-[1000px] mx-auto p-[36px]
              flex flex-col gap-[27px] items-center justify-center
            "
          >
            <h2 className="font-bold text-[30px] md:text-[50px] text-center text-white">
              Наши клиенты
            </h2>

            <div className="flex w-full justify-center">
              <div
                className="
                  grid gap-[15px] mb-[30px]
                  grid-cols-2
                  sm:grid-cols-2
                  md:grid-cols-3
                  xl:grid-cols-3
                  justify-items-center
                  w-fit
                "
              >
                {displayedClients.map((client, index) => (
                  <a
                    key={index}
                    href={client.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-none cursor-default w-[136px] h-[53px] justify-self-center xl:w-[230px] xl:h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]"
                  >
                    <Image
                      src={client.img}
                      alt={client.altText}
                      width={144}
                      height={22}
                      placeholder="blur"
                      blurDataURL={fallbackBase64Img}
                      className="object-contain max-w-[90%] max-h-[90%]"
                    />
                  </a>
                ))}
              </div>
            </div>

            
            <button
                onClick={toggleShowAll}
                className={clsx(
                  'w-[150px] h-[25px] lg:w-[206px] lg:h-[35px] cursor-pointer transition-all duration-200 bg-iqGreenColor hover:bg-iqBlueColor hover:text-iqAccentColor text-iqBlueColor flex justify-center items-center rounded-iqXL font-semibold'
                )}
              >
                {showAll ? 'скрыть' : 'смотреть все'}
            </button>
            
          </div>
        </section>
      </div>
    </>
  );
};

export default Clients;

const data = [
  {
    link: 'https://www.kassir.ru/',
    altText: 'Kassir',
    img: '/assets/redesigned/clients/kassir-logo.svg',
  },
  {
    link: 'https://www.fesco.ru/ru/',
    altText: 'FESCO',
    img: '/assets/redesigned/clients/fesco-logo.svg',
  },
  {
    link: 'https://www.pac.ru/',
    altText: 'Pac group',
    img: '/assets/redesigned/clients/pac.svg',
  },
  {
    link: 'https://leto.mos.ru/',
    altText: 'Leto Mos',
    img: '/assets/redesigned/clients/letomos.svg',
  },
  {
    link: 'https://sns.ru/',
    altText: 'SNS Group of companies',
    img: '/assets/redesigned/clients/sns.svg',
  },
  {
    link: 'https://trcont.com/',
    altText: 'trans container',
    img: '/assets/redesigned/clients/transcontainer.svg',
  },
  {
    link: 'https://port.one/',
    altText: 'port',
    img: '/assets/redesigned/clients/port.svg',
  },
  {
    link: 'https://parktaganskiy.ru/',
    altText: 'park taganskiy',
    img: '/assets/redesigned/clients/parktaganskiy.svg',
  },
  {
    link: 'https://www.incom.ru/',
    altText: 'incom',
    img: '/assets/redesigned/clients/Zimamos.svg',
  },
  {
    link: 'https://www.ingos.ru/',
    altText: 'ingosstrakh',
    img: '/assets/redesigned/clients/ingos.svg',
  },
  {
    link: 'https://www.amt.ru/',
    altText: 'AMT Group',
    img: '/assets/redesigned/clients/amt.svg',
  },
  {
    link: 'https://www.vtb.ru/',
    altText: 'VTB',
    img: '/assets/redesigned/clients/vtb.svg',
  },
  {
    link: 'https://park-sokolniki.ru/',
    altText: 'park sokolniki',
    img: '/assets/redesigned/clients/sokolniki.svg',
  },
  {
    link: 'https://www.mosoblduma.ru/',
    altText: 'mosoblduma',
    img: '/assets/redesigned/clients/mosoblduma.svg',
  },
  {
    link: 'https://parkfili.ru/',
    altText: 'park fili',
    img: '/assets/redesigned/clients/parkfili.svg',
  },
  {
    link: 'https://culture.gov.ru/',
    altText: 'ministry of culture of the Russian Federation',
    img: '/assets/redesigned/clients/mincult.svg',
  },
  {
    link: 'https://xn--1-btb1c.xn--p1ai/',
    altText: 'esb',
    img: '/assets/redesigned/clients/esb.svg',
  },
  {
    link: 'https://moscowzoo.ru/',
    altText: 'Zoo Moscow',
    img: '/assets/redesigned/clients/moszoo.svg',
  },
  {
    link: 'https://mosoblpark.ru/',
    altText: 'mosoblpark',
    img: '/assets/redesigned/clients/mosoblpark.svg',
  },
  {
    link: 'https://tdpat.ru/',
    altText: 'tdpat',
    img: '/assets/redesigned/clients/tdpat.svg',
  },
  {
    link: 'https://ramenki.su/',
    altText: 'Ramenki',
    img: '/assets/redesigned/clients/Ramenki.svg',
  },
  {
    link: 'https://vostizm.ru/',
    altText: 'vost izmailovo',
    img: '/assets/redesigned/clients/vostizm.svg',
  },
  {
    link: 'https://uvao.mos.ru/',
    altText: 'uvao mos',
    img: '/assets/redesigned/clients/uvao.svg',
  },
  {
    link: 'https://zima.mos.ru/',
    altText: 'Zima Mos',
    img: '/assets/redesigned/clients/Zimamos.svg',
  },
  {
    link: 'http://mosopen.ru/district/cao/documents/3',
    altText: 'cao mos',
    img: '/assets/redesigned/clients/cao.svg',
  }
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
