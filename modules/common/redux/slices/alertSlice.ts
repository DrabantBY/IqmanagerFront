import type { PayloadAction } from '@reduxjs/toolkit';
import type { CommonType } from '@common/types';
import type { AppState } from 'store/store'; // refactor this store

import { createSlice } from '@reduxjs/toolkit';

type AlertStateType = { value: CommonType.Alert | null };

const initialState: AlertStateType = { value: null };

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    showAlert: (_, action: PayloadAction<CommonType.Alert>) => ({
      value: action.payload,
    }),
    hideAlert: () => ({ value: null }),
  },
});

export const { showAlert, hideAlert } = alertSlice.actions;
export const alertReducer = alertSlice.reducer;
export const alertSelector = (state: AppState) => state.alert;
