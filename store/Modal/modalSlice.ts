import { createSlice } from "@reduxjs/toolkit";
import {
  IBasketItem,
  IOrderItem,
} from "../../components/PAGES/Basket/BasketPageContainer";
import { ImageType, VideoType } from "../Posts/postByIdSlice";

type LOGIN = "LOGIN";
type ORDER = "ORDER";
type ORDER_SUCCESS = "ORDER_SUCCESS";
type EDIT_ORDER = "EDIT_ORDER";
type REGISTER = "REGISTER";
type RESET_PASSWORD = "RESET_PASSWORD";
type REQUEST = "REQUEST";
type NONE = "";
type SUCCESS = "SUCCESS";
type REGISTER_PERSONAL_DATA = "REGISTER_PERSONAL_DATA";
type LANGUAGE_SELECTION = "LANGUAGE_SELECTION";
type LOCATION_SELECTION = "LOCATION_SELECTION";
type PERFORMER_DATA = "PERFORMER_DATA";
type SEARCH = "SEARCH";
type PURCHASE = "PURCHASE";
type GET_PERFORMER_PHONE = "GET_PERFORMER_PHONE";

export type modalContentType =
  | LOGIN
  | SUCCESS
  | REGISTER
  | ORDER
  | PURCHASE
  | ORDER_SUCCESS
  | NONE
  | REQUEST
  | GET_PERFORMER_PHONE
  | LANGUAGE_SELECTION
  | LOCATION_SELECTION
  | REGISTER_PERSONAL_DATA
  | RESET_PASSWORD
  | EDIT_ORDER
  | SEARCH
  | PERFORMER_DATA;

export interface ModalState {
  open: boolean;
  content: modalContentType;
  data: {
    images?: ImageType[];
    videos?: VideoType[];
    orderData?: IBasketItem;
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
    data: VideoType[];
  };
}
export interface ISetModalImages {
  payload: {
    data: ImageType[];
  };
}
export interface ISetOrderData {
  payload: {
    data: IBasketItem;
  };
}

export const modalSlice = createSlice({
  name: "modal",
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
