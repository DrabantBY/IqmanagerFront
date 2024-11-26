import { createSlice } from "@reduxjs/toolkit";
import { HYDRATE } from "next-redux-wrapper";
import { AppThunk } from "../store";

export type PerformerData = {
  name: string;
  role: "performer";
};

export interface PerformerHeaderDataState {
  data: PerformerData;
  isLoggedIn: boolean;
  loading: boolean;
  error: string;
}

export interface ISetHeader {
  payload: PerformerHeaderDataState;
}

export interface IUpdateHeader {
  payload: {
    name: string;
    role: "performer";
  };
}

const initialState = {
  data: {
    name: null,
    role: null,
  },
  isLoggedIn: false,
  loading: false,
  error: null,
} as PerformerHeaderDataState;

export const performerHeaderSlice = createSlice({
  name: "performerHeader",
  initialState,
  reducers: {
    setHeader: (
      state,
      action: {
        payload: PerformerHeaderDataState;
      }
    ) => {
      state = action.payload;
    },
    setLogin: (state, action: { payload: { data: boolean } }) => {
      state.isLoggedIn = action.payload.data;
    },
    setData: (state, action: IUpdateHeader) => {
      state.data = action.payload;
    },
    setError: (
      state,
      action: {
        payload: {
          error: string;
        };
      }
    ) => {
      state.error = action.payload.error;
    },
    setLoading: (
      state,
      action: {
        payload: {
          loading: boolean;
        };
      }
    ) => {
      state.loading = action.payload.loading;
    },
    setIsLoggedIn: (
      state,
      action: {
        payload: {
          isLoggedIn: boolean;
        };
      }
    ) => {
      state.isLoggedIn = action.payload.isLoggedIn;
    },
    clearHeader: () => initialState,
  },

  extraReducers: {
    [HYDRATE]: (state) => {
      // console.log("HYDRATE", state, action.payload);
      return {
        ...state,
        // ...action.payload.header,
      };
    },
  },
});

export const fetchPerformerHeaderData = (): AppThunk => async (dispatch) => {
  try {
    dispatch(
      performerHeaderSlice.actions.setHeader({
        data: initialState.data,
        error: null,
        isLoggedIn: false,
        loading: true,
      })
    );

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_PERFORMER_SERVER_BASE}/api/header`,
      {
        method: "GET",
        credentials: "include",
      }
    );
    const data = await res.json();

    dispatch(
      performerHeaderSlice.actions.setHeader({
        data,
        error: null,
        loading: false,
        isLoggedIn: true,
      })
    );
  } catch (error) {
    dispatch(
      performerHeaderSlice.actions.setHeader({
        data: initialState.data,
        error: "failed to fetch header data",
        loading: false,
        isLoggedIn: false,
      })
    );
  }
};
