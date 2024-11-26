//loc todo ?
//seo todo

import { AppState, wrapper } from '../../../store/store';
import { connect } from 'react-redux';
import { fetchPosts, fetchQuantityPosts } from '../../../store/Posts/postsSlice';
import PostsPageContainer from '../../../components/PAGES/Posts/PostsPageContainer';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { LocalesEnum } from '../../../components/Modal/LanguageAndLocation/LanguageSelection';
import { useSelectUserLocation } from '../../../hooks/useSelectUserLocation';
import Head from 'next/head';

const Posts = (props: Props) => {
  useSelectUserLocation();

  const pageData: PostsPageOptionsType = {
    id: props.pid,
    currentPage: props.page,
    sorting: props.sorting,
    country: props.country,
    region: props.region,
    city: props.city,
    postsPerPage: props.postsPerPage,
    minPrice: props.minPrice,
    maxPrice: props.maxPrice,
    minStars: props.minRating,
    quantity: props.quantity,
    ...(props.date && { date: props.date }),
  };

  return (
    <>
      <Head>
        <title>IQmanager</title>
      </Head>
      <PostsPageContainer id={pageData.id} pageOptions={pageData} />
    </>
  );
};

interface IPostsSeoData {
  title: string;
}

interface Props {
  seoData: IPostsSeoData;
  pid: number;
  page: number;
  sorting: SortingOptions;
  country: string;
  region: string;
  city: string;
  postsPerPage: number;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  quantity: number;
  date?: string;
}

export default connect((state: AppState) => state)(Posts);

const parseURLQuery = (query: string | string[], fallback = '') => {
  return query ? (typeof query === 'string' ? query : query[0]) : fallback;
};

export const getServerSideProps = wrapper.getServerSideProps(
  (store) =>
    async ({ locale, query, res }) => {
      res.setHeader(
        'Cache-Control',
        'no-store, no-cache, must-revalidate, proxy-revalidate',
      );
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      res.setHeader('Surrogate-Control', 'no-store');

      const id = Number(parseURLQuery(query.pid, '0'))
        ? Number(parseURLQuery(query.pid, '0'))
        : 0;
      const page = Number(parseURLQuery(query.page, '0'))
        ? Number(parseURLQuery(query.page, '0'))
        : 0;
      // AREA =============================================================
      const country = parseURLQuery(query.country, 'Россия');
      const region = parseURLQuery(query.region, 'Москва и Московская обл.');
      const city = parseURLQuery(query.city, 'Москва');

      // SORTING ==========================================================
      let sorting = parseURLQuery(query.sort, 'pu');
      const sortingOptions = ['pu', 'pd', 'su', 'sd'];
      if (!sortingOptions.includes(sorting)) {
        sorting = 'pu';
      }

      let minPrice = parseInt(parseURLQuery(query.minPrice, '0'));
      if (!Number(minPrice)) {
        minPrice = 0;
      }

      let maxPrice = parseInt(parseURLQuery(query.maxPrice, '0'));
      if (!Number(maxPrice)) {
        maxPrice = 0;
      }

      let minRating = parseInt(parseURLQuery(query.minRating, '0'));
      if (!Number(minRating)) {
        minRating = 0;
      }

      let postsPerPage = parseInt(parseURLQuery(query.perPage, '16'));
      if (!Number(postsPerPage)) {
        postsPerPage = 16;
      }

      const date = parseURLQuery(query.date);

      //============================

      const PropsFetchPost: [
        number,       
        string,
        string,
        string,
        number,
        number,
        number,
        number,
        number,
        LocalesEnum,
        string?
      ] = [
        id,
        country,
        region,
        sorting,
        minPrice,
        maxPrice,
        minRating,
        postsPerPage,
        page,
        locale as LocalesEnum,
      ];
      
      if (date) {
        PropsFetchPost.push(date);
      }
      
      await store.dispatch(fetchPosts(...PropsFetchPost));

      //============================

      const PropsFetchQuantityPosts: [
        number,       
        string,
        string,
        number,
        number,
        number,
        string?
      ] = [
        id, 
        country, 
        region, 
        minPrice, 
        maxPrice, 
        minRating
      ]

      if (date) {
        PropsFetchQuantityPosts.push(date);
      }

      const number = await store.dispatch(fetchQuantityPosts(...PropsFetchQuantityPosts));

      return {
        props: {
          ...(await serverSideTranslations(locale, [
            'common',
            'header',
            'footer',
            'modals',
            'sidebar',
            'postspage',
          ])),
          pid: id,
          page: page,
          sorting,
          country,
          region,
          city,
          minPrice,
          maxPrice,
          minRating,
          postsPerPage,
          quantity: number,
          ...(date && { date: date }),
        },
      };
    },
);

type SORT_BY_PRICE_UP = 'pu';
type SORT_BY_PRICE_DOWN = 'pd';
type SORT_BY_STARS_UP = 'su';
type SORT_BY_STARS_DOWN = 'sd';
export type SortingOptions =
  | SORT_BY_PRICE_UP
  | SORT_BY_PRICE_DOWN
  | SORT_BY_STARS_UP
  | SORT_BY_STARS_DOWN;

export type PostsPageOptionsType = {
  id?: number;
  currentPage: number;
  sorting?: SortingOptions;
  country?: string;
  region?: string;
  city?: string;
  postsPerPage: number;
  minPrice: number;
  maxPrice: number;
  minStars: number;
  quantity: number;
  date?: string;
};
