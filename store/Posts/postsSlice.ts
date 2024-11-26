import { createSlice } from "@reduxjs/toolkit";
import { HYDRATE } from "next-redux-wrapper";
import { LocalesEnum } from "../../components/Modal/LanguageAndLocation/LanguageSelection";
import { CurrencyEnum } from "../../utils/currency/getCurrencyIcon";
import { BreadcrumbEntry } from "../Categories/categoriesByIdSlice";
import { AppThunk } from "../store";

export interface Post {
  id: number;
  name: string;
  title: string;
  image: string;
  address: string | null;
  views: number | null;
  stars: number;
  like: boolean;
  currency: CurrencyEnum;
  price: number;
}

type PostsByCategoryIdType = {
  postsList?: Post[];
  currentCategoryName: string;
  postsNumber?: number;
  loading: boolean;
  error: string | null;
  breadcrumbData: BreadcrumbEntry[];
  currentId: number;
};

interface PostsState {
  [id: number]: PostsByCategoryIdType;
}

interface ISetPosts {
  payload: {
    [id: number]: PostsByCategoryIdType;
  };
}

const initialState: PostsState = {};

export const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setPosts: (state, action: ISetPosts) => {
      return { ...state, ...action.payload };
    },
  },

  extraReducers: {
    [HYDRATE]: (state, action) => {
      // console.log("HYDRATE", state, action.payload);
      return {
        ...state,
        ...action.payload.posts,
      };
    },
  },
});

export const setPosts =
  (
    id: number,
    prevState: PostsByCategoryIdType,
    sortedPostsList: Post[]
  ): AppThunk =>
  async (dispatch) => {
    dispatch(
      postsSlice.actions.setPosts({
        [id]: {
          error: null,
          loading: false,
          postsList:
            sortedPostsList.length === prevState.postsNumber
              ? sortedPostsList
              : prevState.postsList,
          postsNumber: prevState ? prevState.postsNumber : null,
          currentCategoryName: prevState ? prevState.currentCategoryName : null,
          breadcrumbData: prevState ? prevState.breadcrumbData : [],
          currentId: id,
        },
      })
    );
  };

export const clearPosts =
  (id: number, prevState?: PostsByCategoryIdType): AppThunk =>
  async (dispatch) => {
    dispatch(
      postsSlice.actions.setPosts({
        [id]: {
          error: null,
          loading: false,
          postsList: [],
          postsNumber: prevState ? prevState.postsNumber : null,
          currentCategoryName: prevState ? prevState.currentCategoryName : null,
          breadcrumbData: [],
          currentId: id,
        },
      })
    );
  };

export const fetchPosts =
  (
    id: number,
    country: string,
    region: string,
    sorting: string,
    minPrice = 0,
    maxPrice = 0,
    rating = 0,
    quantity = 10,
    page = 0,
    language: LocalesEnum = LocalesEnum.ru
  ): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        postsSlice.actions.setPosts({
          [id]: {
            error: null,
            loading: true,
            postsList: [],
            postsNumber: null,
            currentCategoryName: null,
            breadcrumbData: [],
            currentId: id,
          },
        })
      );

      let URL = `/api/posts?id=${id}&c=${encodeURI(country)}&r=${encodeURI(
        region
      )}`;
      if (quantity) {
        URL += `&q=${quantity}`;
      } else {
        URL += `&q=${10}`;
      }
      if (page) {
        URL += `&p=${page}`;
      } else {
        URL += `&p=${0}`;
      }
      if (minPrice) {
        URL += `&min=${minPrice}`;
      }
      if (maxPrice) {
        URL += `&max=${maxPrice}`;
      }
      if (rating) {
        URL += `&s=${rating}`;
      }
      if (sorting) {
        URL += `&${sorting}=true`;
      } else {
        URL += `&pu=true`;
      }
      if (language) {
        URL += `&lg=${language}`;
      } else {
        URL += `&lg=ru`;
      }

      const dataRes = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}${URL}`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      const nameFromHeader = await Buffer.from(
        dataRes.headers.get("category"),
        "base64"
      ).toString("utf-8");
      const data = await dataRes.json();

      let quantityURL = `/api/getQuantityPosts?id=${id}`;
      if (country) {
        quantityURL += `&c=${country}`;
      } else {
        quantityURL += `&c=Россия`;
      }
      if (region) {
        quantityURL += `&r=${region}`;
      } else {
        quantityURL += `&c=Москва и Московская обл.`;
      }
      if (minPrice) {
        quantityURL += `&min=${minPrice}`;
      }
      if (maxPrice) {
        quantityURL += `&max=${maxPrice}`;
      }
      if (rating) {
        quantityURL += `&s=${rating}`;
      }
      const numberRes = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}${quantityURL}`
      );
      const number = await numberRes.json();

      const breadcrumbRes = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/history/${id}?lg=${language}`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      const breadcrumbData = await breadcrumbRes.json();

      dispatch(
        postsSlice.actions.setPosts({
          [id]: {
            error: null,
            loading: false,
            postsList: data,
            postsNumber: number,
            currentCategoryName: nameFromHeader,
            breadcrumbData: breadcrumbData,
            currentId: id,
          },
        })
      );
    } catch (error) {
      dispatch(
        postsSlice.actions.setPosts({
          [id]: {
            error: JSON.stringify(error),
            loading: false,
            postsList: [],
            postsNumber: null,
            currentCategoryName: null,
            breadcrumbData: [],
            currentId: id,
          },
        })
      );
    }
  };
