import { createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { AppThunk } from '../store';

export interface NotificationItem {
  message: string;
  styles: 'ERROR' | 'SUCCESS' | 'INFO';
  timeout?: number;
}

export interface NotificationsState {
  data: NotificationItem[];
  error: string | null;
}

interface IAddNotification {
  payload: {
    data: NotificationItem | null;
    error: string | null;
  };
}

export const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    data: [],
    error: null,
  } as NotificationsState,

  reducers: {
    addNotification: (state, action: IAddNotification) => {
      // state.data = action.payload.data
      //   ? [...state.data, action.payload.data]
      //   : state.data;
      if (state.data.length > 0) {
        if (
          state.data.filter(
            (item) => item.message === action.payload.data?.message,
          )
        ) {
          state.data = state.data.slice();
        } else {
          state.data = [...state.data, action.payload.data];
        }
      } else {
        state.data = [...state.data, action.payload.data];
      }
      state.error = action.payload.error;
    },
    removeNotification: (state, action: IAddNotification) => {
      // ...state,
      state.data = action.payload.data
        ? state.data.filter(
            (item) => item.message !== action.payload.data.message,
          )
        : state.data;
      state.error = action.payload.error;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => {
      const payload = (
        action as { payload?: { notifications?: NotificationsState } }
      ).payload;
      if (!payload?.notifications) return;

      return {
        ...state,
        ...payload.notifications,
      };
    });
  },
});

export const addNotification =
  (message: NotificationItem): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        notificationsSlice.actions.addNotification({
          data: message,
          error: null,
        }),
      );
    } catch (error) {
      dispatch(
        notificationsSlice.actions.addNotification({
          data: null,
          error: 'Failed to add the notification',
        }),
      );
    }
  };

export const removeNotification =
  (message: NotificationItem): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        notificationsSlice.actions.removeNotification({
          data: message,
          error: null,
        }),
      );
    } catch (error) {
      dispatch(
        notificationsSlice.actions.removeNotification({
          data: null,
          error: 'Failed to remove the notification',
        }),
      );
    }
  };
