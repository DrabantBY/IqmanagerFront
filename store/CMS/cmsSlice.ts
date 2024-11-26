import { createSlice } from "@reduxjs/toolkit";
import { IBasketItem } from "../../components/PAGES/Basket/BasketPageContainer";
import { ImageType, VideoType } from "../Posts/postByIdSlice";
import { CmsSectionsEnum } from "./cmsSectionsEnum";

export interface ModalState {
  currentSection: CmsSectionsEnum;
  drawerOpen: boolean;
}

const initialState: ModalState = {
  currentSection: null,
  drawerOpen: false,
};

export const cmsSlice = createSlice({
  name: "CMS",
  initialState,
  reducers: {
    setCurrentCMSSection: (
      state,
      action: {
        payload: {
          section: CmsSectionsEnum;
        };
      }
    ) => {
      state.currentSection = action.payload.section;
    },
    openDrawer: (state) => {
      state.drawerOpen = true;
    },
    closeDrawer: (state) => {
      state.drawerOpen = false;
    },
  },
});

export const { setCurrentCMSSection, closeDrawer, openDrawer } =
  cmsSlice.actions;

export default cmsSlice.reducer;
