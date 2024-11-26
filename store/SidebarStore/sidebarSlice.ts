import { createSlice } from '@reduxjs/toolkit';

export interface SidebarState {
  isOpen: boolean;
}

const initialState: SidebarState = {
  isOpen: false,
};

export const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState,
  reducers: {
    toggleSidebarOff: (state) => {
      state.isOpen = false;
    },
    toggleSidebarOn: (state) => {
      state.isOpen = true;
    },
  },
});

export const { toggleSidebarOff, toggleSidebarOn } = sidebarSlice.actions;

export default sidebarSlice.reducer;

