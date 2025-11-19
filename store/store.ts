import { configureStore } from '@reduxjs/toolkit';

import {
  alertReducer,
  cartReducer,
  userReducer,
  dialogReducer,
  menuReducer,
  searchReducer,
  listenerSearchMiddleware,
  listenerFavoritesMiddleware,
} from '@common/redux';

import { headerSlice } from './HeaderData/headerSlice';
import { postsSlice } from './Posts/postsSlice';
import { selectedEventSlice } from './SelectedEvent/selectedEventSlice';

import { modalSlice } from './Modal/modalSlice';

import { geolocationSlice } from './Geolocation/geolocationSlice';
import { cmsSlice } from './CMS/cmsSlice';
import { newPostSlice } from '../components/NewPostForm/model/slice/newPostSlice';
import { avatarDrawerSlice } from '../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { orderDrawerSlice } from '../components/PAGES/Posts/model/slice/orderDrawerSlice';
import { extraPostSlice } from '../components/NewPostForm/model/slice/newPostExtraSlice';
import { paymentSlice } from '../components/Modal/PurchaseModal/model/slice/paymentSlice';
import { ordersSlice } from './Orders/ordersSlice';
import {
  iqmanagerApi,
  cmsApi,
  performerApi,
  clientApi,
  categoriesApi,
  footerApi,
  adminBasketApi,
} from './api';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { createWrapper } from 'next-redux-wrapper';

export const makeStore = () =>
  configureStore({
    reducer: {
      alert: alertReducer,
      cart: cartReducer,
      user: userReducer,
      menu: menuReducer,
      dialog: dialogReducer,
      search: searchReducer,
      [cmsSlice.name]: cmsSlice.reducer,
      [iqmanagerApi.reducerPath]: iqmanagerApi.reducer,
      [cmsApi.reducerPath]: cmsApi.reducer,
      [performerApi.reducerPath]: performerApi.reducer,
      [clientApi.reducerPath]: clientApi.reducer,
      [categoriesApi.reducerPath]: categoriesApi.reducer,
      [footerApi.reducerPath]: footerApi.reducer,
      [selectedEventSlice.name]: selectedEventSlice.reducer,
      [postsSlice.name]: postsSlice.reducer,
      [headerSlice.name]: headerSlice.reducer,
      [modalSlice.name]: modalSlice.reducer,
      [geolocationSlice.name]: geolocationSlice.reducer,
      [avatarDrawerSlice.name]: avatarDrawerSlice.reducer,
      [newPostSlice.name]: newPostSlice.reducer,
      [extraPostSlice.name]: extraPostSlice.reducer,
      [orderDrawerSlice.name]: orderDrawerSlice.reducer,
      [paymentSlice.name]: paymentSlice.reducer,
      [ordersSlice.name]: ordersSlice.reducer,

      [adminBasketApi.reducerPath]: adminBasketApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .prepend(
          listenerSearchMiddleware.middleware,
          listenerFavoritesMiddleware.middleware,
        )
        .concat(
          iqmanagerApi.middleware,
          categoriesApi.middleware,
          footerApi.middleware,
          clientApi.middleware,
          performerApi.middleware,
          cmsApi.middleware,
          adminBasketApi.middleware,
        ),
    devTools: process.env.NODE_ENV === 'development',
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;

export const wrapper = createWrapper<AppStore>(makeStore);
