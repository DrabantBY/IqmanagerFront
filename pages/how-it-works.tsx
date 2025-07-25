import React from 'react';
import Head from 'next/head';
import PageHeader from '../components/UI/PageHeader';
import { VideoComponent } from '../components/UI/VideoComponent/VideoComponent';

const HowItWorks = () => {
  return (
    <>
      <Head>
        <title>Инструкции для заказчиков компании IQmanager</title>
        <meta
          name="description"
          content="Подробные инструкции по заказу мероприятий и отдельных услуг на портале IQmanager. Информация для заказчиков, инструкции в формате видео и PDF."
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title="Инструкция для заказчика" />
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
