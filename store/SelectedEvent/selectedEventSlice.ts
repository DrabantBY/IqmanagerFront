import { createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';

import { AppThunk } from '../store';
import type { PostType } from '@common/types';

export interface SelectedEvent {
  id: number | null;
  address: string[] | null;
  extras: PostType.Extra[];
  priceDelivery: number;
}

const initialState = {
  id: null,
  address: [],
  priceDelivery: 0,
  extras: [],
  extraIds: [],
} as SelectedEvent;

export const selectedEventSlice = createSlice({
  name: 'selectedEvent',

  initialState,

  reducers: {
    reset: () => initialState,
    setEventId: (
      state,
      action: {
        payload: {
          data: number;
        };
      },
    ) => {
      state.id = action.payload.data;
    },

    setEventExtraById: (
      state,
      action: {
        payload: {
          data: PostType.Extra;
          extraId: number;
        };
      },
    ) => {
      const ids = state.extras.map((item) => item.id);
      const index = ids.indexOf(action.payload.extraId);
      if (index >= 0) {
        state.extras[index] = action.payload.data;
      } else {
        state.extras.push(action.payload.data);
      }
    },

    setAddress: (
      state,
      action: {
        payload: {
          data: string[];
        };
      },
    ) => {
      state.address = action.payload.data;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => {
      const payload = (
        action as { payload?: { selectedEvent?: SelectedEvent } }
      ).payload;

      if (!payload?.selectedEvent) return;

      return {
        ...state,
        ...payload.selectedEvent,
      };
    });
  },
});

// =======================================

export const { setEventId } = selectedEventSlice.actions;

export const setSelectedEventId =
  (id: number): AppThunk =>
  (dispatch) => {
    dispatch(
      selectedEventSlice.actions.setEventId({
        data: id,
      }),
    );
  };
export const setSelectedEventExtraById =
  (extras: PostType.Extra, extraId: number): AppThunk =>
  (dispatch) => {
    dispatch(
      selectedEventSlice.actions.setEventExtraById({
        data: extras,
        extraId: extraId,
      }),
    );
  };

export const setSelectedEventAddress =
  (addresses: string[]): AppThunk =>
  (dispatch) => {
    dispatch(
      selectedEventSlice.actions.setAddress({
        data: addresses,
      }),
    );
  };
