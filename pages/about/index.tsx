import Head from 'next/head';

import {
  VideoResume,
  OurProject,
  ForClients,
  OurMission,
  OurHistory,
  OurPartner,
  SelectUs,
  OurPrinciples,
  AboutForm,
  OurTrust,
  OurEvents,
} from '@about/components';

const clientSectionData = [
  {
    srcImage: '/assets/about/image1.jpg',
    title: 'Для артистов и подрядчиков',
    list: [
      'Создайте профиль, загрузите портфолио, укажите даты доступности.',
      'Получайте заказы, работайте с гарантией оплаты.',
      'Повышайте рейтинг и привлекайте больше клиентов.',
    ],
  },
  {
    srcImage: '/assets/about/image2.jpg',
    title: 'Для заказчиков',
    list: [
      'Создайте профиль, загрузите портфолио, укажите даты доступности.',
      'Получайте заказы, работайте с гарантией оплаты',
      'Повышайте рейтинг и привлекайте больше клиентов.',
    ],
  },
];

const aboutFormData = [
  {
    title: 'Хотите увеличить продажи с помощью IQ Manager?',
    srcImage: '/assets/about/sales.jpg',
    submitLabel: 'обсудить проект',
  },

  {
    title: 'Хотите праздник, который запомнится надолго?',
    srcImage: '/assets/about/holiday.jpg',
    submitLabel: 'обсудить праздник',
  },
];

const AboutPage = () => {
  return (
    <>
      <Head>
        <title>
          О компании IQmanager: подробно о нашем проекте, история, видео
        </title>
        <meta
          name="description"
          content="На странице вы сможете почитать подробно компании IQmanager по организации праздников под ключ в Москве. Короткое видео о нас, история, описание проекта"
        />
      </Head>
      <VideoResume />
      <OurProject />

      {clientSectionData.map((item, i) => (
        <ForClients key={i} {...item} />
      ))}

      {aboutFormData.map((item, i) => (
        <AboutForm key={i} {...item} />
      ))}

      <OurMission />
      <OurHistory />
      <OurPartner />
      <SelectUs />
      <OurPrinciples />
      <OurTrust />

      <OurEvents />
    </>
  );
};
export default AboutPage;
