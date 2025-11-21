import type { PayloadAction } from '@reduxjs/toolkit';
import type { DIALOG_TYPE_ENUM } from '@layout/enums';

import { createSlice } from '@reduxjs/toolkit';

type DialogStateType = { type: DIALOG_TYPE_ENUM | null };

const initialState: DialogStateType = { type: null };

const dialogSlice = createSlice({
  name: 'dialog',
  initialState,
  reducers: {
    upsertDialogState: (
      state,
      { payload }: PayloadAction<DIALOG_TYPE_ENUM | null>,
    ) => {
      state.type = payload;
    },

    resetDialogState: (state) => {
      state.type = null;
    },
  },
  selectors: {
    selectDialogType: ({ type }) => type,
  },
});

export const dialogReducer = dialogSlice.reducer;
export const { upsertDialogState, resetDialogState } = dialogSlice.actions;
export const { selectDialogType } = dialogSlice.selectors;
