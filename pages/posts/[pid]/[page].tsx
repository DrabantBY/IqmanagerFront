//loc todo ?
//seo todo

import { AppState, wrapper } from "../../../store/store";
import { connect } from "react-redux";
import { fetchPosts } from "../../../store/Posts/postsSlice";
import PostsPageContainer from "../../../components/PAGES/Posts/PostsPageContainer";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { LocalesEnum } from "../../../components/Modal/LanguageAndLocation/LanguageSelection";
import { useSelectUserLocation } from "../../../hooks/useSelectUserLocation";
import Head from "next/head";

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
  };
  return (
    <>
      <Head>
        <title>Пос</title>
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
}

export default connect((state: AppState) => state)(Posts);

const parseURLQuery = (query: string | string[], fallback = "") => {
  return query ? (typeof query === "string" ? query : query[0]) : fallback;
};

export const getServerSideProps = wrapper.getServerSideProps(
  (store) =>
    async ({ locale, query }) => {
      const id = Number(parseURLQuery(query.pid, "0"))
        ? Number(parseURLQuery(query.pid, "0"))
        : 0;
      const page = Number(parseURLQuery(query.page, "0"))
        ? Number(parseURLQuery(query.page, "0"))
        : 0;
      // AREA =============================================================
      const country = parseURLQuery(query.country, "Россия");
      const region = parseURLQuery(query.region, "Москва и Московская обл.");
      const city = parseURLQuery(query.city, "Москва");

      // SORTING ==========================================================
      let sorting = parseURLQuery(query.sort, "pu");
      const sortingOptions = ["pu", "pd", "su", "sd"];
      if (!sortingOptions.includes(sorting)) {
        sorting = "pu";
      }

      let minPrice = parseInt(parseURLQuery(query.minPrice, "0"));
      if (!Number(minPrice)) {
        minPrice = 0;
      }

      let maxPrice = parseInt(parseURLQuery(query.maxPrice, "0"));
      if (!Number(maxPrice)) {
        maxPrice = 0;
      }

      let minRating = parseInt(parseURLQuery(query.minRating, "0"));
      if (!Number(minRating)) {
        minRating = 0;
      }

      let postsPerPage = parseInt(parseURLQuery(query.perPage, "16"));
      if (!Number(postsPerPage)) {
        postsPerPage = 16;
      }
      await store.dispatch(
        fetchPosts(
          id,
          country,
          region,
          sorting,
          minPrice,
          maxPrice,
          minRating,
          postsPerPage,
          page,
          locale as LocalesEnum
        )
      );

      return {
        props: {
          ...(await serverSideTranslations(locale, [
            "common",
            "header",
            "footer",
            "modals",
            "sidebar",
            "postspage",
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
        },
      };
    }
);

type SORT_BY_PRICE_UP = "pu";
type SORT_BY_PRICE_DOWN = "pd";
type SORT_BY_STARS_UP = "su";
type SORT_BY_STARS_DOWN = "sd";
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
};
