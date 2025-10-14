import type { PayloadAction } from '@reduxjs/toolkit';
import type { CommonType } from '@common/types';

import { createSlice } from '@reduxjs/toolkit';

type AlertStateType = { alert: CommonType.Alert | null };

const initialState: AlertStateType = { alert: null };

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    showAlert: (_, action: PayloadAction<CommonType.Alert>) => ({
      alert: action.payload,
    }),
    hideAlert: () => ({ alert: null }),
  },
  selectors: {
    selectAlert: (state) => state.alert,
  },
});

export const alertReducer = alertSlice.reducer;
export const { showAlert, hideAlert } = alertSlice.actions;
export const { selectAlert } = alertSlice.selectors;
