import type { GetServerSideProps } from 'next';
import type { HomeTypes } from '@home/types';

import Head from 'next/head';

import { HomeService } from '@home/services';
import {
  BannerSection,
  PopularCategoriesSection,
  PopularStarsSection,
  ShowcaseSection,
  ActionListSection,
  ClientsSection,
} from '@home/components';

type HomePageProps = {
  categories: HomeTypes.PopularCategory[];
  stars: HomeTypes.PopularStar[];
  banners: HomeTypes.Banner[];
};

export const getServerSideProps = (async () => {
  const [categories, stars, banners] = await HomeService.loadHomePageData();

  return {
    props: {
      categories,
      stars,
      banners,
    },
  };
}) satisfies GetServerSideProps<HomePageProps>;

const HomePage = ({ categories, stars, banners }: HomePageProps) => {
  return (
    <>
      <Head>
        <title>
          IQManager | Каталог артистов на праздник. Артисты и шоу на праздник.
          База артистов
        </title>
        <meta name="apple-mobile-web-app-title" content="IQ Manager" />
        <meta
          name="description"
          content="Первый интернет-магазин артистов в России! Большая база, оригинальные жанры на любой праздник: для детских и взрослых мероприятий"
        />
      </Head>
      <h1 className="pageTitle">Главная</h1>
      <BannerSection banners={banners} />
      <ShowcaseSection />
      <PopularCategoriesSection categories={categories} />
      <PopularStarsSection stars={stars} />
      <ActionListSection />
      <ClientsSection />
    </>
  );
};

export default HomePage;
