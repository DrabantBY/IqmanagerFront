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
      const newNotification = action.payload.data;
      if (newNotification) {
        const alreadyExists = state.data.some(
          (item) => item.message === newNotification.message,
        );
        if (!alreadyExists) {
          state.data.push(newNotification);
        }
      }
      state.error = action.payload.error;
    },
    removeNotification: (state, action: IAddNotification) => {
      const notificationToRemove = action.payload.data;
      if (notificationToRemove) {
        state.data = state.data.filter(
          (item) => item.message !== notificationToRemove.message,
        );
      }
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
