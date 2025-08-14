import type { GetServerSideProps } from 'next';
import type { HomeTypes } from '@home/types';

import Head from 'next/head';

import { CLIENTS } from 'consts/clients';

import { HomeService } from '@home/services';
import {
  PopularCategoriesSection,
  PopularStarsSection,
  ShowcaseSection,
  ActionListSection,
} from '@home/components';

import { BannersSection } from '../components/PAGES/Landing/Components/BannersSection/BannersSection';
import { LogosGrid } from '../components/UI/LogosGrid/LogosGrid';

type HomePagePropsType = {
  categories: HomeTypes.PopularCategory[];
  stars: HomeTypes.PopularStar[];
};

export const getServerSideProps = (async () => {
  const [categories, stars] = await HomeService.loadHomePageData();

  return {
    props: {
      categories,
      stars,
    },
  };
}) satisfies GetServerSideProps<HomePagePropsType>;

const HomePage = ({ categories, stars }: HomePagePropsType) => {
  return (
    <>
      <Head>
        <title>
          IQManager | Каталог артистов на праздник. Артисты и шоу на праздник.
          База артистов
        </title>
        <meta name="apple-mobile-web-app-title" content="IQManager" />
        <meta
          name="description"
          content="Первый интернет-магазин артистов в России! Большая база, оригинальные жанры на любой праздник: для детских и взрослых мероприятий"
        />
      </Head>

      <BannersSection />

      <ShowcaseSection />

      <PopularCategoriesSection categories={categories} />

      <PopularStarsSection stars={stars} />

      <ActionListSection />

      <LogosGrid title="Наши клиенты" data={CLIENTS} cardsAmount={12} />
    </>
  );
};

export default HomePage;
