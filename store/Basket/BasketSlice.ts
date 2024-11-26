import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BasketSlice {
  id: number | null;
  deleteId: number[] | null;
}

const initialState: BasketSlice = {
  id: null,
  deleteId: null,
};

export const basketSlice = createSlice({
  name: 'basket',
  initialState,
  reducers: {
    setId(state, action: PayloadAction<number>) {
      state.id = action.payload;
    },
    setIdForDeleteOrder(state, action: PayloadAction<number[] | null>) {
      state.deleteId = action.payload;
    },
    removeId(state) {
      state.id = null;
    },
  },
});

export const { actions: basketAction } = basketSlice;
