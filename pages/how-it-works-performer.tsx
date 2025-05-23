//loc ok
//seo ok

import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import React from 'react';
import Button from '../components/UI/Buttons/Button';
import PageHeader from '../components/UI/PageHeader';
import { VideoComponent } from '../components/UI/VideoComponent/VideoComponent';

const documents = [
  {
    name: 'Бытовой райдер для Ведущего',
    link: '/assets/documentsWebsite/Райдер_ведущего.docx',
  },
  {
    name: 'Технический райдер для Ведущего',
    link: '/assets/documentsWebsite/технический_райдер_ведущего.docx',
  },
  {
    name: 'Бытовой райдер для Звезды',
    link: '/assets/documentsWebsite/райдер_звезды.docx',
  },
  {
    name: 'Технический райдер для Звезды',
    link: '/assets/documentsWebsite/технический_райдер_звезды.docx',
  },
  {
    name: 'Райдер для номера',
    link: '/assets/documentsWebsite/райдер_номера.docx',
  },
];
const presents = [
  {
    name: 'Для площадок',
    link: '/assets/documentsWebsite/ploshyadki.pdf',
  },
  {
    name: 'Для владельцев автопарка',
    link: '/assets/documentsWebsite/avtopark.pdf',
  },
  {
    name: 'Для артистов',
    link: '/assets/documentsWebsite/artist.pdf',
  },
];

const HowItWorksPerformer = () => {
  const { t } = useTranslation('how-it-works-performer');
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
        <PageHeader title={t('how-it-works-performer-header')}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="how-it-works__container">
            <div className="flex gap-x-6 gap-y-6 sm:flex-col md:flex-row justify-center flex-wrap xl:mb-[100px] md:mb-[80px] sm:mb-[48px]">
              <VideoComponent
                width="320"
                height="208"
                header="Первичная регистрация и отправка заявки на договор"
                link="https://www.youtube.com/embed/dIw1ARy4-pA?si=mAmXNHFYM8u7Rupx"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Создание объявления на примере 'ведущего'"
                link="https://www.youtube.com/embed/mqsQ9Ls_HyQ?si=a0BgdJz8g6D8wPxQ"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Создание объявления на примере 'аниматора'"
                link="https://www.youtube.com/embed/mqsQ9Ls_HyQ?si=4MxiHsZZBZHcGKUr"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Создание объявления на примере 'диджея'"
                link="https://www.youtube.com/embed/mqsQ9Ls_HyQ?si=3ebhD-wUhX8rVWEw"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Создание объявления на примере 'ресторана'"
                link="https://www.youtube.com/embed/mqsQ9Ls_HyQ?si=25tzjv0YuBv0qLiS"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Создание объявления на примере услуги по 'аренде оборудования'"
                link="https://www.youtube.com/embed/mqsQ9Ls_HyQ?si=rOHwn7o9RimvfUMo"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Создание объявления на примере услуги по 'аренде транспорта'"
                link="https://www.youtube.com/embed/mqsQ9Ls_HyQ?si=rOHwn7o9RimvfUMo"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Ведение календаря"
                link="https://www.youtube.com/embed/9q5gbj3Aito?si=MSm6dAuNADQLtR0P"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Подтверждение заказа, отметка о выполнении"
                link="https://www.youtube.com/embed/SVyHxA0jw7Y?si=mmdBFlj5GXO7r6Db"
              />
              <VideoComponent
                width="320"
                height="208"
                header="Регистрация звёзд"
                link="https://www.youtube.com/embed/UQEe6PksBec?si=KVSCY4fF-GjPgxaH"
              />
            </div>
            <div className="flex flex-col gap-y-6  xl:mb-[100px] md:mb-[80px] sm:mb-[48px]">
              <h3 className="text-center boldText">
                Образцы райдеров для скачивания
              </h3>
              <div className="flex flex-wrap gap-x-2 gap-y-3">
                {documents.map((doc) => (
                  <a
                    href={doc.link}
                    key={doc.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button type="button" style="GHOST" title={doc.name} />
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-y-6">
              <h3 className="text-center boldText">Презентации</h3>
              <div className="flex flex-wrap gap-x-2 gap-y-3">
                {presents.map((doc) => (
                  <a
                    href={doc.link}
                    key={doc.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button type="button" style="GHOST" title={doc.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HowItWorksPerformer;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'how-it-works-performer',
    ])),
  },
});
