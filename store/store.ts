import {
  configureStore,
  getDefaultMiddleware,
  ThunkAction,
} from "@reduxjs/toolkit";
import { Action } from "redux";

import { categoriesSlice } from "./Categories/categoriesSlice";
import { headerSlice } from "./HeaderData/headerSlice";
import { categoriesByIdSlice } from "./Categories/categoriesByIdSlice";
import { postsSlice } from "./Posts/postsSlice";
import { selectedEventSlice } from "./SelectedEvent/selectedEventSlice";
import { notificationsSlice } from "./Notifications/notificationsSlice";
import { createWrapper } from "next-redux-wrapper";
import { modalSlice } from "./Modal/modalSlice";
import { sidebarSlice } from "./SidebarStore/sidebarSlice";
import { postByIdSlice } from "./Posts/postByIdSlice";
import { iqmanagerApi } from "./api/iqmApi";
import { footerApi } from "./api/footerApi";
import { categoriesApi } from "./api/categoriesApi";
import { imagesApi } from "./api/imagesApi";
import { performerHeaderSlice } from "./HeaderData/performerHeaderSlice";
import { geolocationSlice } from "./Geolocation/geolocationSlice";
import { cmsSlice } from "./CMS/cmsSlice";
import { cmsApi } from "./api/cmsApi";

// const makeStore = () => configureStore(confStoreContent);
const makeStore = () =>
  configureStore({
    reducer: {
      [cmsSlice.name]: cmsSlice.reducer,
      [performerHeaderSlice.name]: performerHeaderSlice.reducer,
      [iqmanagerApi.reducerPath]: iqmanagerApi.reducer,
      [cmsApi.reducerPath]: cmsApi.reducer,
      [imagesApi.reducerPath]: imagesApi.reducer,
      [categoriesApi.reducerPath]: categoriesApi.reducer,
      [footerApi.reducerPath]: footerApi.reducer,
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
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        iqmanagerApi.middleware,
        categoriesApi.middleware,
        footerApi.middleware
      ),
    devTools: process.env.NEXT_PUBLIC_MODE === "dev" ? true : false,
    // devTools: true,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppState = ReturnType<AppStore["getState"]>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  AppState,
  unknown,
  Action
>;

// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
// setupListeners(store.dispatch)

export const wrapper = createWrapper<AppStore>(makeStore);

export const confStoreContent = {
  reducer: {
    [performerHeaderSlice.name]: performerHeaderSlice.reducer,
    [iqmanagerApi.reducerPath]: iqmanagerApi.reducer,
    [imagesApi.reducerPath]: imagesApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [footerApi.reducerPath]: footerApi.reducer,
    [notificationsSlice.name]: notificationsSlice.reducer,
    [selectedEventSlice.name]: selectedEventSlice.reducer,
    // [basketSlice.name]: basketSlice.reducer,
    [categoriesSlice.name]: categoriesSlice.reducer,
    [postsSlice.name]: postsSlice.reducer,
    [headerSlice.name]: headerSlice.reducer,
    [categoriesByIdSlice.name]: categoriesByIdSlice.reducer,
    [postByIdSlice.name]: postByIdSlice.reducer,
    [modalSlice.name]: modalSlice.reducer,
    [geolocationSlice.name]: geolocationSlice.reducer,
    [sidebarSlice.name]: sidebarSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      iqmanagerApi.middleware,
      categoriesApi.middleware,
      footerApi.middleware
    ),
  devTools: process.env.NEXT_PUBLIC_MODE === "dev" ? true : false,
  // devTools: true,
};
