import { PayloadAction } from '@reduxjs/toolkit';
import { buildSlice } from '../../../../../store/lib/buildSlice/buildSlice';
import { OrderChildrenType } from '../libs/getOrderDrawerChildren';

export interface OrderDrawerState {
  isOpen: boolean;
  children?: OrderChildrenType | null;
}

const initialState: OrderDrawerState = {
  isOpen: false,
  children: null,
};

export const orderDrawer = buildSlice({
  name: 'orderDrawer',
  initialState,
  reducers: {
    setIsOrderDrawerOpen: (
      state: OrderDrawerState,
      action: PayloadAction<boolean>,
    ) => {
      state.isOpen = action.payload;
    },

    setOrderDrawerChildren: (
      state: OrderDrawerState,
      action: PayloadAction<OrderChildrenType>,
    ) => {
      state.children = action.payload;
    },
  },
});

export const [useOrderDrawerActions, orderDrawerSlice] = orderDrawer;
