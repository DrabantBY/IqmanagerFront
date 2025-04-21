import {
  configureStore,
  // getDefaultMiddleware,
  ThunkAction,
} from '@reduxjs/toolkit';
import { Action } from 'redux';

import { categoriesSlice } from './Categories/categoriesSlice';
import { headerSlice } from './HeaderData/headerSlice';
import { categoriesByIdSlice } from './Categories/categoriesByIdSlice';
import { postsSlice } from './Posts/postsSlice';
import { selectedEventSlice } from './SelectedEvent/selectedEventSlice';
import { notificationsSlice } from './Notifications/notificationsSlice';
import { createWrapper } from 'next-redux-wrapper';
import { modalSlice } from './Modal/modalSlice';
import { sidebarSlice } from './SidebarStore/sidebarSlice';
import { postByIdSlice } from './Posts/postByIdSlice';
import { geolocationSlice } from './Geolocation/geolocationSlice';
import { cmsSlice } from './CMS/cmsSlice';
import { cmsApi } from './api/cmsApi';
import { imagesApi } from './api/imagesApi';
import { footerApi } from './api/footerApi';
import { iqmanagerApi } from './api/iqmApi';
import { categoriesApi } from './api/categoriesApi';
import { basketSlice } from './Basket/BasketSlice';
import { performerApi } from './api/performerApi';
import { clientApi } from './api/userApi';
import { newPostSlice } from '../components/NewPostForm/model/slice/newPostSlice';
import { avatarDrawerSlice } from '../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { orderDrawerSlice } from '../components/PAGES/Posts/model/slice/orderDrawerSlice';
import { extraPostSlice } from '../components/NewPostForm/model/slice/newPostExtraSlice';
import { paymentApi } from './api/paymentApi';
import { paymentSlice } from '../components/Modal/PurchaseModal/model/slice/paymentSlice';
import { ordersSlice } from './Orders/ordersSlice';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// import { contractFormSlice } from '../components/ContractsForms/model/slice/ConrtactFormSlice';

// const makeStore = () => configureStore(confStoreContent);
const makeStore = () =>
  configureStore({
    reducer: {
      [cmsSlice.name]: cmsSlice.reducer,
      [iqmanagerApi.reducerPath]: iqmanagerApi.reducer,
      [cmsApi.reducerPath]: cmsApi.reducer,
      [performerApi.reducerPath]: performerApi.reducer,
      [clientApi.reducerPath]: clientApi.reducer,
      [imagesApi.reducerPath]: imagesApi.reducer,
      [categoriesApi.reducerPath]: categoriesApi.reducer,
      [footerApi.reducerPath]: footerApi.reducer,
      [paymentApi.reducerPath]: paymentApi.reducer,
      [notificationsSlice.name]: notificationsSlice.reducer,
      [selectedEventSlice.name]: selectedEventSlice.reducer,
      [categoriesSlice.name]: categoriesSlice.reducer,
      [postsSlice.name]: postsSlice.reducer,
      [headerSlice.name]: headerSlice.reducer,
      [categoriesByIdSlice.name]: categoriesByIdSlice.reducer,
      [postByIdSlice.name]: postByIdSlice.reducer,
      [modalSlice.name]: modalSlice.reducer,
      [geolocationSlice.name]: geolocationSlice.reducer,
      [sidebarSlice.name]: sidebarSlice.reducer,
      [avatarDrawerSlice.name]: avatarDrawerSlice.reducer,
      [basketSlice.name]: basketSlice.reducer,
      [newPostSlice.name]: newPostSlice.reducer,
      [extraPostSlice.name]: extraPostSlice.reducer,
      [orderDrawerSlice.name]: orderDrawerSlice.reducer,
      [paymentSlice.name]: paymentSlice.reducer,
      [ordersSlice.name]: ordersSlice.reducer,
      // [contractFormSlice.name]: contractFormSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        iqmanagerApi.middleware,
        categoriesApi.middleware,
        footerApi.middleware,
        clientApi.middleware,
        performerApi.middleware,
        imagesApi.middleware,
        cmsApi.middleware,
        paymentApi.middleware,
      ),
    devTools: process.env.NEXT_PUBLIC_MODE === 'dev' ? true : false,
    // devTools: true,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  AppState,
  unknown,
  Action
>;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;

/* ---------- next-redux-wrapper ---------- */
export const wrapper = createWrapper<AppStore>(makeStore);
