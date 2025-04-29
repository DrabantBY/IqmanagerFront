// store/Categories/categoriesByIdSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { AppThunk, AppState } from '../store';

import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { Category } from './categoriesSlice';
import type { UnknownAction } from 'redux';

/* ------------------------------------------------------------------ */
/* Типы                                                                */
/* ------------------------------------------------------------------ */
export type BreadcrumbEntry = [string, number];

export interface CategoriesState {
  categoriesList: Category[] | null;
  currentCategoryId: number | null;
  categoryName: string | null;
  loading: boolean;
  error: string | null;
  breadcrumbData: BreadcrumbEntry[] | null;
}

/* ------------------------------------------------------------------ */
/* Начальное состояние                                                 */
/* ------------------------------------------------------------------ */
const initialState: CategoriesState = {
  categoriesList: null,
  currentCategoryId: null,
  categoryName: null,
  loading: false,
  error: null,
  breadcrumbData: null,
};

interface HydrateAction extends UnknownAction {
  type: typeof HYDRATE;
  payload: Record<string, unknown>;
}

const isHydrateAction = (action: UnknownAction): action is HydrateAction => {
  return action.type === HYDRATE;
};


/* ------------------------------------------------------------------ */
/* Slice                                                               */
/* ------------------------------------------------------------------ */
export const categoriesByIdSlice = createSlice({
  name: 'categoriesById',
  initialState,

  reducers: {
    setCategoriesById: (state, { payload }: { payload: CategoriesState }) => {
      Object.assign(state, payload); // «Иммутабельное» обновление через Immer
    },
  },
  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => {
      if (isHydrateAction(action)) {
        const payload = action.payload as { categoriesById?: CategoriesState };
  
        if (payload?.categoriesById) {
          return {
            ...state,
            ...payload.categoriesById,
          };
        }
      }
  
      return state;
    });
  }
  
});

/* ------------------------------------------------------------------ */
/* Thunk для загрузки категории                                        */
/* ------------------------------------------------------------------ */
export const fetchCategoriesById =
  (id: number, language: LocalesEnum): AppThunk =>
  async (dispatch) => {
    const set = categoriesByIdSlice.actions.setCategoriesById;

    try {
      // состояние «загрузка…»
      dispatch(
        set({
          ...initialState,
          loading: true,
          currentCategoryId: id,
        }),
      );

      /* --- запросы ----------------------------------------------- */
      const [catRes, bcRes] = await Promise.all([
        fetch(`${CLIENT_SERVER_BASE}/api/category/${id}?lg=${language}`, {
          credentials: 'include',
        }),
        fetch(`${CLIENT_SERVER_BASE}/api/history/${id}?lg=${language}`, {
          credentials: 'include',
        }),
      ]);

      const categoryName = Buffer.from(
        catRes.headers.get('category') ?? '',
        'base64',
      ).toString('utf-8');

      const [categoriesList, breadcrumbData] = await Promise.all([
        catRes.json() as Promise<Category[]>,
        bcRes.json() as Promise<BreadcrumbEntry[]>,
      ]);

      /* --- успех -------------------------------------------------- */
      dispatch(
        set({
          ...initialState,
          categoriesList,
          breadcrumbData,
          categoryName,
          currentCategoryId: id,
          loading: false,
        }),
      );
    } catch {
      /* --- ошибка -------------------------------------------------- */
      dispatch(
        set({
          ...initialState,
          error: `Failed to fetch categories by id ${id}`,
          currentCategoryId: id,
        }),
      );
    }
  };

/* ------------------------------------------------------------------ */
/* Селектор                                                            */
/* ------------------------------------------------------------------ */
export const selectCategoriesById = (state: AppState) =>
  state[categoriesByIdSlice.name].categoriesList;
