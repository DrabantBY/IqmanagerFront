//seo ok
//loc ok

import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import React from 'react';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import PageHeader from '../components/UI/PageHeader';
import { VideoComponent } from '../components/UI/VideoComponent/VideoComponent';

const HowItWorks = () => {
  const { t } = useTranslation('how-it-works');
  return (
    <>
      <Head>
        <title>{t('seoTitle')}</title>
        <meta name="description" content={t('seoDesc')} />
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title={t('how-it-works-header')}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="how-it-works__container">
            <div className="video__wrapper flex gap-x-6 gap-y-6 sm:flex-col md:flex-row justify-center">
              <VideoComponent
                width="320"
                height="208"
                header="Заказ мероприятия"
                link="https://www.youtube.com/embed/zdvSRoR1Ng0?si=y8vzRSWwQAvWP4Ym"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Заказ и оплата фотостудии"
                link="https://www.youtube.com/embed/dIw1ARy4-pA?si=mAmXNHFYM8u7Rupx"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HowItWorks;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'how-it-works',
    ])),
  },
});
