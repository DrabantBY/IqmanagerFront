import { PayloadAction } from '@reduxjs/toolkit';
import { buildSlice } from '../../../../../store/lib/buildSlice/buildSlice';
import { AvatarDrawerChildrenType } from '../libs/getDrawerChildren';

export interface AvatarDrawerState {
  isOpen: boolean;
  children: AvatarDrawerChildrenType | null;
}

const initialState: AvatarDrawerState = {
  isOpen: false,
  children: null,
};

export const avatarDrawer = buildSlice({
  name: 'avatarDrawer',
  initialState,
  reducers: {
    setIsDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload;
    },

    setDrawerChildren: (
      state,
      action: PayloadAction<AvatarDrawerChildrenType>,
    ) => {
      state.children = action.payload;
    },
  },
});

export const [useAvatarDrawerActions, avatarDrawerSlice] = avatarDrawer;
