import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '../../components/PAGES/Backoffice/Sections/OrdersSection/model/types/performerOrders';

export interface OrderState {
  selectedOrder: Order | null;
}

const initialState: OrderState = {
  selectedOrder: null,
};

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    selectOrder: (state, action: PayloadAction<Order>) => {
      state.selectedOrder = action.payload;
    },
    resetSelectedOrder: (state) => {
      state.selectedOrder = null;
    },
  },
});

export const { selectOrder, resetSelectedOrder } = ordersSlice.actions;

export default ordersSlice.reducer;
