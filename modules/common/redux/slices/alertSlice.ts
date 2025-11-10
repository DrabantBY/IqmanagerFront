import type { PayloadAction } from '@reduxjs/toolkit';
import type { CommonType } from '@common/types';

import { createSlice } from '@reduxjs/toolkit';
import { ALERT_DELAY } from '@common/const';

type AlertStateType = { alert: CommonType.Alert | null };

const initialState: AlertStateType = { alert: null };

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    showSuccess: (_, { payload }: PayloadAction<string>) => ({
      alert: { type: 'SUCCESS', delay: ALERT_DELAY, message: payload },
    }),

    showInfo: (_, { payload }: PayloadAction<string>) => ({
      alert: { type: 'INFO', delay: ALERT_DELAY, message: payload },
    }),

    showError: (_, { payload }: PayloadAction<string>) => ({
      alert: { type: 'ERROR', delay: ALERT_DELAY, message: payload },
    }),

    showWarning: (_, { payload }: PayloadAction<string>) => ({
      alert: { type: 'WARNING', delay: ALERT_DELAY, message: payload },
    }),

    hideAlert: () => ({ alert: null }),
  },
  selectors: {
    selectAlert: ({ alert }) => alert,
  },
});

export const alertReducer = alertSlice.reducer;
export const { showSuccess, showInfo, showError, showWarning, hideAlert } =
  alertSlice.actions;
export const { selectAlert } = alertSlice.selectors;
