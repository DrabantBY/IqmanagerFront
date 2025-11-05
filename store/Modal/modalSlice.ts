import { createSlice } from '@reduxjs/toolkit';
import { IBasketItem } from '../../components/PAGES/Basket/BasketPageContainer';
import type { PostType } from '@common/types';

export type modalContentType =
  | string
  | 'LOGIN'
  | 'SUCCESS'
  | 'REGISTER'
  | 'ORDER'
  | 'ORDER_ADMIN'
  | 'ORDER_SUCCESS'
  | ''
  | 'REQUEST'
  | 'GET_PERFORMER_PHONE'
  | 'LANGUAGE_SELECTION'
  | 'LOCATION_SELECTION'
  | 'REGISTER_PERSONAL_DATA'
  | 'PERFORMER_RESET_PASSWORD'
  | 'RESET_PASSWORD'
  | 'SEARCH'
  // | 'PERFORMER_DATA'
  | 'REGISTER_PERFORMER'
  | 'PERFORMER_LOGIN'
  | 'ADMIN_LOGIN'
  | 'PERFORMER_REGISTER_PERSONAL_DATA'
  | 'FEEDBACK_FORM'
  | 'PERFORMER_ORDER_INFO'
  | null;

export interface ModalState {
  open: boolean;
  content: modalContentType;
  data: {
    images?: PostType.ImageSet[];
    videos?: PostType.VideoSet[];
    orderData?: IBasketItem | null;
  };
}

const initialState: ModalState = {
  open: false,
  content: null,
  data: {
    images: [],
    videos: [],
    orderData: null,
  },
};

export interface IModalAction {
  payload: modalContentType;
}
export interface ISetModalVideos {
  payload: {
    data: PostType.VideoSet[];
  };
}
export interface ISetModalImages {
  payload: {
    data: PostType.ImageSet[];
  };
}
export interface ISetOrderData {
  payload: {
    data: IBasketItem | null;
  };
}

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    toggleModalOff: (state) => {
      state.open = false;
      state.content = null;
    },
    toggleModalOn: (state, action: IModalAction) => {
      state.open = true;
      state.content = action.payload;
    },
    setModalImages: (state, action: ISetModalImages) => {
      state.data.images = action.payload.data;
    },
    setModalVideos: (state, action: ISetModalVideos) => {
      state.data.videos = action.payload.data;
    },
    setOrderData: (state, action: ISetOrderData) => {
      state.data.orderData = action.payload.data;
    },
  },
});

export const { toggleModalOff, toggleModalOn, setModalImages, setModalVideos } =
  modalSlice.actions;

export default modalSlice.reducer;
