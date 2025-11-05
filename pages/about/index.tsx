import Head from 'next/head';

import {
  OurNavigation,
  VideoResume,
  OurProject,
  ForClients,
  OurMission,
  OurPartner,
  OurSelect,
  OurPrinciples,
  AboutForm,
  OurEvents,
  AboutAction,
  AboutBlock,
  OurHolidays,
} from '@about/components';

const artistSectionData = {
  id: 'forArtists',
  srcImage: '/assets/about/artist.jpg',
  title: 'Для артистов и подрядчиков',
  list: [
    'Регистрируйтесь как исполнитель в личном кабинете',
    'Заполни данные и оформите договор',
    'Опубликуйте своё объявление и принимайте заказы',
  ],
};

const aboutActionRegistration = {
  title: 'Станьте частью нашей сцены — зарегистрируйтесь как артист!',
  label: 'зарегистрироваться',
  register: true,
};

const clientSectionData = {
  id: 'forCustomers',
  srcImage: '/assets/about/client.jpg',
  title: 'Для заказчиков',
  list: [
    'Выбирайте подходящих исполнителей всего в пару кликов',
    'Бронируйте и оплачивайте удобным способом онлайн',
    'Получайте «праздник под ключ» без лишних хлопот',
  ],
};

const aboutActionCategories = {
  title: 'Музыканты, ведущие, площадки — всё в одном каталоге',
  label: 'смотреть каталог',
  link: '/categories',
};

const boostSalesForm = {
  id: 'boostSales',
  title: 'Хотите увеличить продажи с помощью IQ Manager?',
  srcImage: '/assets/about/sales.jpg',
  submitLabel: 'обсудить проект',
};

const orderEventForm = {
  id: 'orderEvent',
  title: 'Хотите праздник, который запомнится надолго?',
  srcImage: '/assets/about/holiday.jpg',
  submitLabel: 'обсудить праздник',
};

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

      <h1 className="pageTitle">О нас</h1>
      <VideoResume />
      <OurNavigation />
      <OurProject />
      <ForClients {...artistSectionData} />
      <AboutAction {...aboutActionRegistration} />
      <ForClients {...clientSectionData} />
      <AboutAction {...aboutActionCategories} />
      <OurMission />
      <OurPartner />
      <OurSelect />
      <OurPrinciples />
      <AboutBlock />
      <AboutForm {...boostSalesForm} />
      <OurHolidays />
      <OurEvents />
      <AboutForm {...orderEventForm} />
    </>
  );
};
export default AboutPage;
