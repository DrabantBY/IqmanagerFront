import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { getLSBasketIds } from '../../hooks/lsBasket/LSBasket';
import { getLsFavoritesIds } from '../../hooks/lsFavorites/LSFavorites';
import { isServer } from '../../utils/isServer';
import { AppState, AppThunk } from '../store';
import { USER_ROLE } from '../../consts/localStorage';
import {
  ADMIN_SERVER_BASE,
  CLIENT_SERVER_BASE,
  PERFORMER_SERVER_BASE,
} from '../../consts/url';

const serializeRole = (role: Role | null): string => JSON.stringify(role);

const initialState = {
  data: {
    basketIds: [],
    favoritesIds: [],
    favoritesCount: 0,
    basketCount: 0,
    name: null,
    agent: false,
    role: null,
    blockStatus: false,
    country: null,
    region: null,
    city: null,
  },
  isLoggedIn: false,
  loading: false,
  error: null,
  // triedToFetch: false,
  refetchBasketToggle: 0,
} as HeaderDataState;

interface ISetIds {
  payload: {
    data: number[];
  };
}

export const headerSlice = createSlice({
  name: 'header',
  initialState,
  reducers: {
    incrementRefetchBasketToggle: (state): void => {
      state.refetchBasketToggle = state.refetchBasketToggle + 1;
    },
    setLogin: (state, action: { payload: { data: boolean } }) => {
      state.isLoggedIn = action.payload.data;
    },
    setBasketIds: (state, action: ISetIds) => {
      state.data.basketCount = action.payload.data.length;
      state.data.basketIds = action.payload.data;
    },
    setFavoritesIds: (state, action: ISetIds) => {
      if (action.payload && action.payload.data) {
        state.data.favoritesCount = action.payload.data.length;
        state.data.favoritesIds = action.payload.data;
      }
    },
    addBasketId: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (!Array.isArray(state.data.basketIds)) {
        state.data.basketIds = [];
      }

      if (!state.data.basketIds.includes(id)) {
        state.data.basketIds.push(id);
        state.data.basketCount += 1;
      }
    },

    removeBasketId: (
      state,
      action: {
        payload: {
          data: number;
        };
      },
    ) => {
      state.data.basketIds = state.data.basketIds.filter(
        (id) => id !== action.payload.data,
      );
      state.data.basketCount = Math.max(0, state.data.basketCount - 1);
    },
    addFavoriteId: (
      state,
      action: {
        payload: {
          data: number;
        };
      },
    ) => {
      state.data.favoritesIds = [
        ...state.data.favoritesIds,
        action.payload.data,
      ];
      state.data.favoritesCount = state.data.favoritesCount + 1;
    },
    removeFavoriteId: (
      state,
      action: {
        payload: {
          data: number;
        };
      },
    ) => {
      state.data.favoritesIds = state.data.favoritesIds.filter(
        (id) => id !== action.payload.data,
      );
      state.data.favoritesCount = Math.max(0, state.data.favoritesCount - 1);
    },
    setHeader: (state, action: ISetHeader) => {
      state.error = action.payload.error;
      state.loading = action.payload.loading;
      state.isLoggedIn = action.payload.isLoggedIn;
      state.data = action.payload.data;
      // state.triedToFetch = action.payload.triedToFetch;
    },
    setLoading: (
      state,
      action: {
        payload: {
          data: boolean;
        };
      },
    ) => {
      state.loading = action.payload.data;
    },
    setError: (
      state,
      action: {
        payload: {
          data: string;
        };
      },
    ) => {
      state.error = action.payload.data;
    },
    clearHeader: () => initialState,
  },

  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => {
      const incoming = (action as any).payload?.header as
        | HeaderDataState
        | undefined;
      if (!incoming) return;
      if (state.isLoggedIn) return;
      if (!incoming.isLoggedIn) return;
      return { ...state, ...incoming };
    });
  },
});

interface HeaderApiData {
  name: string;
  agent: boolean;
  favorites: number[];
  basket: number[] | null;
  role: Role;
  blockStatus: boolean;
  country?: string;
  region?: string;
  city?: string;
}

export const incrementBasketToggle = (): AppThunk => (dispatch) => {
  dispatch(headerSlice.actions.incrementRefetchBasketToggle());
};

export const setBasketIds =
  (ids: number[]): AppThunk =>
  (dispatch) => {
    dispatch(
      headerSlice.actions.setBasketIds({
        data: ids,
      }),
    );
  };
export const updateHeaderBasketAndFavs = (): AppThunk => async (dispatch) => {
  try {
    dispatch(
      headerSlice.actions.setLoading({
        data: true,
      }),
    );
    dispatch(
      headerSlice.actions.setError({
        data: '',
      }),
    );

    const res = await fetch(`${CLIENT_SERVER_BASE}/api/header`, {
      method: 'GET',
      credentials: 'include',
    });
    const data: HeaderApiData = (await res.json()) as HeaderApiData;
    if (res.ok) {
      dispatch(headerSlice.actions.setBasketIds({ data: data.basket ?? [] }));
      dispatch(headerSlice.actions.setFavoritesIds({ data: data.favorites }));
    }
  } catch (error) {
    dispatch(
      headerSlice.actions.setLoading({
        data: true,
      }),
    );
    dispatch(
      headerSlice.actions.setError({
        data: 'Failed to update data',
      }),
    );
  }
};
export const setFavoritesIds =
  (ids: number[]): AppThunk =>
  (dispatch) => {
    dispatch(
      headerSlice.actions.setFavoritesIds({
        data: ids,
      }),
    );
  };

export const addBasketId =
  (id: number): AppThunk =>
  (dispatch) => {
    dispatch(headerSlice.actions.addBasketId(id));
  };
export const removeBasketId =
  (id: number): AppThunk =>
  (dispatch) => {
    dispatch(
      headerSlice.actions.removeBasketId({
        data: id,
      }),
    );
  };
export const addFavoriteId =
  (id: number): AppThunk =>
  (dispatch) => {
    dispatch(
      headerSlice.actions.addFavoriteId({
        data: id,
      }),
    );
  };
export const removeFavoriteId =
  (id: number): AppThunk =>
  (dispatch) => {
    dispatch(
      headerSlice.actions.removeFavoriteId({
        data: id,
      }),
    );
  };

export const fetchHeaderData =
  (role: Role): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        headerSlice.actions.setHeader({
          loading: true,
          error: null,
          data: initialState.data,
          isLoggedIn: false,
          // triedToFetch: false,
          refetchBasketToggle: 0,
        }),
      );

      const baseUrl = Array.isArray(role)
        ? ADMIN_SERVER_BASE
        : role === 'ROLE_USER'
          ? CLIENT_SERVER_BASE
          : role === 'ROLE_PERFORMER'
            ? PERFORMER_SERVER_BASE
            : CLIENT_SERVER_BASE;

      const res = await fetch(`${baseUrl}/api/header`, {
        method: 'GET',
        credentials: 'include',
      });
      const data: HeaderApiData = (await res.json()) as HeaderApiData;

      const userRole = data.role;

      if (Array.isArray(userRole)) {
        localStorage.setItem(USER_ROLE, JSON.stringify(userRole));
        document.cookie = `userRole=${encodeURIComponent(JSON.stringify(userRole))}; path=/`;
      } else {
        const serialized = serializeRole(userRole);
        localStorage.setItem(USER_ROLE, serialized);
        document.cookie = `userRole=${encodeURIComponent(serialized)}; path=/`;
      }
      // if(Array.isArray(data.role)) {
      //   userRole = data.role[0];
      // }else {
      //   userRole = data.role;
      // }

      // localStorage.setItem(USER_ROLE, userRole);
      // document.cookie = `userRole=${encodeURIComponent(userRole)}; path=/`;

      dispatch(
        headerSlice.actions.setHeader({
          data: {
            basketCount: data.basket?.length ?? 0,
            favoritesCount: data.favorites?.length,
            agent: data.agent,
            name: data.name,
            role: data.role,
            blockStatus: data.blockStatus,
            basketIds: data.basket ?? [],
            favoritesIds: data.favorites ?? [],
            country: data.country || '',
            region: data.region || '',
            city: data.city || '',
          },
          error: null,
          loading: false,
          isLoggedIn: data.name !== null,
          // triedToFetch: true,
          refetchBasketToggle: 0,
        }),
      );
    } catch (error) {
      // console.log(error)
      dispatch(
        headerSlice.actions.setHeader({
          data: initialState.data,
          error: 'failed to fetch header data',
          loading: false,
          isLoggedIn: false,
          // triedToFetch: true,
          refetchBasketToggle: 0,
        }),
      );
      // if login failed, it means user is not logged in, so header data get updated from localStorage:
      if (!isServer) {
        const favorites = getLsFavoritesIds() ?? [];
        const basket = getLSBasketIds() ?? [];

        dispatch(setFavoritesIds(favorites));
        dispatch(setBasketIds(basket));
      }
    }
  };

export const getHeaderData = () => (state: AppState) =>
  state?.[headerSlice.name].data;
export const clearHeader = () => () => headerSlice.actions.clearHeader();

export type UserRole = 'ROLE_PERFORMER' | 'ROLE_USER';
export type AdminRoles =
  | 'SUPER_ADMIN'
  | 'SEO'
  | 'MODERATOR'
  | 'ACCOUNTANT'
  | 'CATALOG'
  | 'CONTRACT'
  | 'ORDERS'
  | 'PATTERN'
  | 'CLIENT'
  | 'APPLICATION';

export type Role = UserRole | AdminRoles[] | null;

export interface UserData {
  name: string | null;
  favoritesIds: number[];
  favoritesCount: number;
  basketIds: number[];
  basketCount: number;
  agent: boolean;
  role: Role;
  blockStatus: boolean;
  country?: string | null;
  region?: string | null;
  city?: string | null;
}

export interface HeaderDataState {
  data: UserData;
  refetchBasketToggle: number;
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
}

export interface ISetHeader {
  payload: HeaderDataState;
}

export interface IUpdateHeader {
  payload: {
    basket?: number | null;
    favorites?: number | null;
    name?: string | null;
    agent?: boolean;
    role?: string | null;
    blockStatus?: boolean | null;
  };
}
