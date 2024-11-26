import { createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { AppState, AppThunk } from '../store';
import { Category } from './categoriesSlice';

interface CategoriesState {
  categoriesList: Category[];
  currentCategoryId: number;
  categoryName: string;
  loading: boolean;
  error: string;
  breadcrumbData: BreadcrumbEntry[];
}

const initialState: CategoriesState = {
  currentCategoryId: null,
  error: null,
  categoryName: null,
  loading: false,
  categoriesList: null,
  breadcrumbData: null,
};

export type BreadcrumbEntry = [string, number];

export const categoriesByIdSlice = createSlice({
  name: 'categoriesById',

  initialState,

  reducers: {
    setCategoriesById: (
      state,
      action: {
        payload: {
          categoriesList: Category[];
          currentCategoryId: number;
          categoryName: string;
          loading: boolean;
          error: string;
          breadcrumbData: BreadcrumbEntry[];
        };
      },
    ) => {
      return action.payload;
    },
  },

  extraReducers: {
    [HYDRATE]: (state, action) => {
      // console.log("HYDRATE", state, action.payload);
      return {
        ...state,
        ...action.payload.categoriesById,
      };
    },
  },
});

export const fetchCategoriesById =
  (id: number, language: LocalesEnum): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        categoriesByIdSlice.actions.setCategoriesById({
          loading: true,
          error: null,
          currentCategoryId: id,
          categoriesList: null,
          breadcrumbData: null,
          categoryName: null,
        }),
      );

      const res = await fetch(
        `${CLIENT_SERVER_BASE}/api/category/${id}?lg=${language}`,
        {
          method: 'GET',
          credentials: 'include',
        },
      );

      const nameFromHeader = await Buffer.from(
        res.headers.get('category'),
        'base64',
      ).toString('utf-8');

      const data = await res.json();

      const breadcrumbRes = await fetch(
        `${CLIENT_SERVER_BASE}/api/history/${id}?lg=${language}`,
        {
          method: 'GET',
          credentials: 'include',
        },
      );
      const breadcrumbData = await breadcrumbRes.json();

      dispatch(
        categoriesByIdSlice.actions.setCategoriesById({
          categoriesList: data,
          error: null,
          currentCategoryId: id,
          loading: false,
          categoryName: nameFromHeader,
          breadcrumbData: breadcrumbData,
        }),
      );
    } catch (error) {
      dispatch(
        categoriesByIdSlice.actions.setCategoriesById({
          error: `failed to fetch categories by id ${id}`,
          loading: false,
          currentCategoryId: id,
          categoriesList: null,
          categoryName: null,
          breadcrumbData: null,
        }),
      );
    }
  };

export const getCategoriesById = () => (state: AppState) =>
  state?.[categoriesByIdSlice.name].categoriesList;
