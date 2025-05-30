import { createSlice } from '@reduxjs/toolkit';
import { IBasketItem } from '../../components/PAGES/Basket/BasketPageContainer';
import { AdminI } from '../../components/PAGES/CMS/Sections/AdminRulesSection/components/AdminsTable/model/types';
import { BannerI } from '../../components/PAGES/CMS/Sections/BannersSection/components/BannersTable/model/types';
import { ServerPaymentsFromClientsResponse } from '../../components/PAGES/CMS/Sections/ClientPaymentsSection/components/PaymentsFromClientsTable/model/types';
import {
  AllContracts,
  ServerContractsResponse,
} from '../../components/PAGES/CMS/Sections/ContractsSection/components/AllContractsTable/model/types';
import {
  getAllModerationPostsServerResponseI,
  PostI,
} from '../../components/PAGES/CMS/Sections/ModerationSection/components/ModerationPostsTable/model/types';
import { ServerOrdersResponse } from '../../components/PAGES/CMS/Sections/OrdersSection/components/OrdersTable/model/types';
import { ServerPerformerPaymentsResponse } from '../../components/PAGES/CMS/Sections/PerformersPaymentsSection/components/PerformerPaymentsTable/model/types';
import { PromoI } from '../../components/PAGES/CMS/Sections/PromoSection/components/PromoTable/model/types';
import { ServerRequestsResponse } from '../../components/PAGES/CMS/Sections/RequestsSection/model/types/requests';
import {
  SEOPost,
  ServerSEOFilteredResponse,
  ServerSEOResponse,
} from '../../components/PAGES/CMS/Sections/SEOSection/components/model/types';
import { ServerPerformersResponse } from '../../components/PAGES/CMS/Sections/UsersSection/components/PerformersTable/model/types';
import { ServerUsersResponse } from '../../components/PAGES/CMS/Sections/UsersSection/components/UsersTable/model/types';
import { ImageType, VideoType } from '../Posts/postByIdSlice';
import { CmsSectionsEnum } from './cmsSectionsEnum';

export interface ModalState {
  currentSection: CmsSectionsEnum | null;
  drawerOpen: boolean;
  isContractFiltersApplied: boolean;
  filteredContracts: ServerContractsResponse | null;
  promoFormStatus: 'create' | 'update' | null;
  selectedPromo: PromoI | null;
  bannerFormStatus: 'create' | 'update' | null;
  selectedBanner: BannerI | null;
  openContractId: null | number;
  openTransactionId: null | string;
  isPerformerFiltersApplied: boolean;
  filteredPerformers: ServerPerformersResponse | null;
  isUserFiltersApplied: boolean;
  filteredUsers: ServerUsersResponse | null;
  filteredOrders: ServerOrdersResponse | null;
  isOrdersFiltersApplied: boolean;
  filteredRequests: ServerRequestsResponse | null;
  isRequestsFiltersApplied: boolean;
  filteredPerformerPayments: ServerPerformerPaymentsResponse | null;
  isPerformerPaymentsFiltersApplied: boolean;
  filteredPaymentsFromClient: ServerPaymentsFromClientsResponse | null;
  isPaymentsFromClientFilteresApplied: boolean;
  adminStatus: 'create' | 'update' | null;
  selectedAdmin: AdminI | null;
  filteredPostsOnModeration: getAllModerationPostsServerResponseI | null;
  isPostsOnModerationFiltersApplied: boolean;
  openRequestId: null | number;
  postOnModerationStatus: 'update' | 'change-performer' | null;
  selectedPostOnModeration: PostI | null;
  isPostStatusUpdatedWithFiltersApplied: boolean;
  filteredSEOPosts: ServerSEOFilteredResponse | null;
  isSEOFiltersApplied: boolean;
  SEOFormStatus: 'create' | 'update' | null;
  selectedSEOPost: SEOPost | null;
}

const initialState: ModalState = {
  currentSection: null,
  drawerOpen: false,
  isContractFiltersApplied: false,
  filteredContracts: null,
  promoFormStatus: null,
  selectedPromo: null,
  bannerFormStatus: null,
  selectedBanner: null,
  openContractId: null,
  openTransactionId: null,
  isPerformerFiltersApplied: false,
  filteredPerformers: null,
  isUserFiltersApplied: false,
  filteredUsers: null,
  filteredOrders: null,
  isOrdersFiltersApplied: false,
  filteredRequests: null,
  isRequestsFiltersApplied: false,
  filteredPerformerPayments: null,
  isPerformerPaymentsFiltersApplied: false,
  filteredPaymentsFromClient: null,
  isPaymentsFromClientFilteresApplied: false,
  adminStatus: null,
  selectedAdmin: null,
  filteredPostsOnModeration: null,
  isPostsOnModerationFiltersApplied: false,
  openRequestId: null,
  postOnModerationStatus: null,
  selectedPostOnModeration: null,
  isPostStatusUpdatedWithFiltersApplied: false,
  filteredSEOPosts: null,
  isSEOFiltersApplied: false,
  SEOFormStatus: null,
  selectedSEOPost: null,
};

export const cmsSlice = createSlice({
  name: 'CMS',
  initialState,
  reducers: {
    setCurrentCMSSection: (
      state,
      action: {
        payload: {
          section: CmsSectionsEnum;
        };
      },
    ) => {
      state.currentSection = action.payload.section;
    },
    openDrawer: (state) => {
      state.drawerOpen = true;
    },
    closeDrawer: (state) => {
      state.drawerOpen = false;
    },
    setIsContractFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isContractFiltersApplied = action.payload;
    },
    setFilteredContracts: (
      state,
      action: {
        payload: ServerContractsResponse | null;
      },
    ) => {
      state.filteredContracts = action.payload;
    },
    setPromoFormStatus: (
      state,
      action: {
        payload: 'create' | 'update' | null;
      },
    ) => {
      state.promoFormStatus = action.payload;
    },
    setSelectedPromo: (
      state,
      action: {
        payload: PromoI | null;
      },
    ) => {
      state.selectedPromo = action.payload;
    },
    setBannerFormStatus: (
      state,
      action: {
        payload: 'create' | 'update' | null;
      },
    ) => {
      state.bannerFormStatus = action.payload;
    },
    setSelectedBanner: (
      state,
      action: {
        payload: BannerI | null;
      },
    ) => {
      state.selectedBanner = action.payload;
    },
    setOpenContractId: (
      state,
      action: {
        payload: number | null;
      },
    ) => {
      state.openContractId = action.payload;
    },
    setOpenTransactionId: (
      state,
      action: {
        payload: string | null;
      },
    ) => {
      state.openTransactionId = action.payload;
    },
    setIsPerformerFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isPerformerFiltersApplied = action.payload;
    },
    setFilteredPerformers: (
      state,
      action: {
        payload: ServerPerformersResponse | null;
      },
    ) => {
      state.filteredPerformers = action.payload;
    },
    setIsUserFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isUserFiltersApplied = action.payload;
    },
    setFilteredUsers: (
      state,
      action: {
        payload: ServerUsersResponse | null;
      },
    ) => {
      state.filteredUsers = action.payload;
    },
    setIsOrdersFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isOrdersFiltersApplied = action.payload;
    },
    setFilteredOrders: (
      state,
      action: {
        payload: ServerOrdersResponse | null;
      },
    ) => {
      state.filteredOrders = action.payload;
    },
    setFilteredRequests: (
      state,
      action: {
        payload: ServerRequestsResponse | null;
      },
    ) => {
      state.filteredRequests = action.payload;
    },
    setIsRequestsFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isRequestsFiltersApplied = action.payload;
    },
    setIsPerformerPaymentsFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isPerformerPaymentsFiltersApplied = action.payload;
    },
    setFilteredPerformerPayments: (
      state,
      action: {
        payload: ServerPerformerPaymentsResponse | null;
      },
    ) => {
      state.filteredPerformerPayments = action.payload;
    },
    setIsPaymentsFromClientFilteresApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isPaymentsFromClientFilteresApplied = action.payload;
    },
    setFilteredPaymentsFromClient: (
      state,
      action: {
        payload: ServerPaymentsFromClientsResponse | null;
      },
    ) => {
      state.filteredPaymentsFromClient = action.payload;
    },
    setAdminRulesStatus: (
      state,
      action: {
        payload: 'create' | 'update' | null;
      },
    ) => {
      state.adminStatus = action.payload;
    },
    setSelectedAdmin: (
      state,
      action: {
        payload: AdminI | null;
      },
    ) => {
      state.selectedAdmin = action.payload;
    },
    setIsPostsOnModerationFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isPostsOnModerationFiltersApplied = action.payload;
    },
    setFilteredPostsOnModeration: (
      state,
      action: {
        payload: getAllModerationPostsServerResponseI | null;
      },
    ) => {
      state.filteredPostsOnModeration = action.payload;
    },
    setOpenRequestId: (
      state,
      action: {
        payload: number | null;
      },
    ) => {
      state.openRequestId = action.payload;
    },
    setPostOnModerationStatus: (
      state,
      action: {
        payload: 'update' | 'change-performer' | null;
      },
    ) => {
      state.postOnModerationStatus = action.payload;
    },
    setSelectedPostOnModeration: (
      state,
      action: {
        payload: PostI | null;
      },
    ) => {
      state.selectedPostOnModeration = action.payload;
    },
    setIsPostStatusUpdatedWithFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isPostStatusUpdatedWithFiltersApplied = action.payload;
    },
    setIsSEOFiltersApplied: (
      state,
      action: {
        payload: boolean;
      },
    ) => {
      state.isSEOFiltersApplied = action.payload;
    },
    setFilteredSEOPosts: (
      state,
      action: {
        payload: ServerSEOFilteredResponse | null;
      },
    ) => {
      state.filteredSEOPosts = action.payload;
    },
    setSEOFormStatus: (
      state,
      action: {
        payload: 'update' | 'create' | null;
      },
    ) => {
      state.SEOFormStatus = action.payload;
    },
    setSelectedSEOPost: (
      state,
      action: {
        payload: SEOPost | null;
      },
    ) => {
      state.selectedSEOPost = action.payload;
    },
  },
});

export const {
  setCurrentCMSSection,
  closeDrawer,
  openDrawer,
  setIsContractFiltersApplied,
  setFilteredContracts,
  setPromoFormStatus,
  setSelectedPromo,
  setBannerFormStatus,
  setSelectedBanner,
  setOpenContractId,
  setOpenTransactionId,
  setIsPerformerFiltersApplied,
  setFilteredPerformers,
  setIsUserFiltersApplied,
  setFilteredUsers,
  setIsOrdersFiltersApplied,
  setFilteredOrders,
  setFilteredRequests,
  setIsRequestsFiltersApplied,
  setIsPerformerPaymentsFiltersApplied,
  setFilteredPerformerPayments,
  setIsPaymentsFromClientFilteresApplied,
  setFilteredPaymentsFromClient,
  setAdminRulesStatus,
  setSelectedAdmin,
  setIsPostsOnModerationFiltersApplied,
  setFilteredPostsOnModeration,
  setOpenRequestId,
  setPostOnModerationStatus,
  setSelectedPostOnModeration,
  setIsPostStatusUpdatedWithFiltersApplied,
  setIsSEOFiltersApplied,
  setFilteredSEOPosts,
  setSelectedSEOPost,
  setSEOFormStatus,
} = cmsSlice.actions;

export default cmsSlice.reducer;
