import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { AppState, AppThunk } from '../store';

export interface Category {
  id: number;
  idParent: number;
  itsEnd: boolean;
  image: string;
  categoryNames: string;
  blurImage: string;
  hidden: boolean;
  history: string;
  serialNumber: number;
  title: string | null;
}

interface CategoriesState {
  categoriesList: Category[] | null;
  loading: boolean;
  error: string | null;
}

const initialState: CategoriesState = {
  error: null,
  loading: false,
  categoriesList: null,
};

export const categoriesSlice = createSlice({
  name: 'categories',

  initialState,

  reducers: {
    setCategories: (
      state,
      action: {
        payload: {
          error: string | null;
          loading: boolean;
          categoriesList: Category[];
        };
      },
    ) => {
      return action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action: UnknownAction) => {
      const payload = (action as { payload?: { categories?: CategoriesState } })
        .payload;
      if (payload?.categories) {
        return {
          ...state,
          ...payload.categories,
        };
      }
    });
  },
});

export const fetchCategories =
  (language: LocalesEnum): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        categoriesSlice.actions.setCategories({
          loading: true,
          error: null,
          categoriesList: [],
        }),
      );

      const res = await fetch(
        `${CLIENT_SERVER_BASE}/api/?lg=${language ? language : 'ru'}`,
      );
      const data = await res.json();

      dispatch(
        categoriesSlice.actions.setCategories({
          categoriesList: data,
          error: null,
          loading: false,
        }),
      );
    } catch (error) {
      dispatch(
        categoriesSlice.actions.setCategories({
          error: 'failed to fetch categories',
          loading: false,
          categoriesList: [],
        }),
      );
    }
  };

export const getCategories = () => (state: AppState) =>
  state?.[categoriesSlice.name].categoriesList;
