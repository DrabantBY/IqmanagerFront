import { createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { CurrencyEnum } from '../../utils/currency/getCurrencyIcon';
import { BreadcrumbEntry } from '../Categories/categoriesByIdSlice';
import { AppThunk } from '../store';

const initialState: PostByIdState = {
  postData: null,
  loading: false,
  error: null,
};
export const postByIdSlice = createSlice({
  name: 'postById',

  initialState,

  reducers: {
    setPost: (state, action: ISetPost) => {
      state.postData = action.payload.data;
      state.error = action.payload.error;
      state.loading = action.payload.loading;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => {
      const payload = (action as { payload?: { postById?: PostByIdState } })
        .payload;

      if (!payload?.postById) return;

      return {
        ...state,
        ...payload.postById,
      };
    });
  },
});

export const fetchPostById =
  (id: number, language: LocalesEnum): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        postByIdSlice.actions.setPost({
          loading: true,
          error: null,
          data: null,
        }),
      );
      const res = await fetch(
        `${CLIENT_SERVER_BASE}/api/post/${id}?lg=${language}`,
      );
      const data: IndividualPost = await res.json();

      dispatch(
        postByIdSlice.actions.setPost({
          data: data,
          error: null,
          loading: false,
        }),
      );
    } catch (error) {
      dispatch(
        postByIdSlice.actions.setPost({
          error: `failed to fetch post by id ${id}`,
          loading: false,
          data: null,
        }),
      );
    }
  };

// TYPES
export type CommentType = {
  id: number;
  name: string;
  text: string;
  stars: number;
  date: number;
};
export type ConditionsType = {
  id: number;
  minTime: number;
  maxTime: number;
  minPerson: number;
  maxPerson: number;
  additionalPrice: number;
  radius: number | null;
  askForTheAddress: boolean;
  askTheNumberOfPeople: boolean;
  askTheDuration: boolean;
};

export enum DeliveryTypes {
  NO_DELIVERY = 'NO_DELIVERY',
  FREE_UNLIMITED = 'FREE_UNLIMITED',
  FREE_LIMITED_KILOMETER = 'FREE_LIMITED_KILOMETER', // если выехал за радиукс плата за км
  FREE_LIMITED_FIXED = 'FREE_LIMITED_FIXED', // если выехал за радиукс плата фикс
  PER_KILOMETER = 'PER_KILOMETER', //  плата за км
  FIXED = 'FIXED',
  FIXED_AND_PER_KILOMETER = 'FIXED_AND_PER_KILOMETER', // фикс + за км
  FIXED_PLUS_FIXED = 'FIXED_PLUS_FIXED', // платная + плата фикс при выезде за радиус
}

export enum PostTypes {
  SERVICES = 'SERVICES',
  RENT = 'RENT',
  TRANSPORT = 'TRANSPORT',
  PRODUCT = 'PRODUCT',
}
export enum PaymentTypes {
  FIX = 'FIX',
  PEOPLE = 'PEOPLE',
  HOURS = 'HOURS',
  HOURS_AND_FIX = 'HOURS_AND_FIX',
}
export enum PaymentMethods {
  SBERBANK = 'SBERBANK',
  BANK_ACCOUNT = 'BANK_ACCOUNT',
  MANDARINPAY = 'MANDARINPAY',
}

export enum ExtraTypesEnum {
  SELECT_SINGLE = 'SELECT_SINGLE',
  SELECT_MULTIPLE = 'SELECT_MULTIPLE',
}

export type ExtraType = {
  id: number;
  type: ExtraTypesEnum;
  title: string;
  ratesAndServices: RatesAndServicesType[];
};

export type RatesAndServicesType = {
  id?: number;
  name: string;
  price: number;
  image: string;
};
export type ImageType = {
  id: number | string;
  path: string;
};

export type VideoType = {
  id: number;
  path: string;
  preview?: {
    id: number;
    previewKey: string;
  } | null;
};

export type PDFType = {
  id: number;
  path: string;
  name: string;
};

export interface IndividualPost {
  stars: number;
  id: number;
  image: string;
  name: string;
  price: number;
  currency: CurrencyEnum;
  title: string;
  views: number;
  like: boolean;
  star: boolean;
  lowPrice: boolean;
  status: boolean;
  address: string | null;
  postType: PostTypes;
  paymentType: PaymentTypes;
  prepayment: number;
  deliveryType?: DeliveryTypes;
  priceForDeliveryFix: number;
  priceForDeliveryKm: number;
  country: string;
  region: string;
  city: string | null;
  performerId: number;
  imagesSet?: ImageType[];
  videoSet?: VideoType[];
  pdfSet: PDFType[];
  extra: ExtraType[];
  comments: CommentType[];
  conditions?: ConditionsType;
  history?: BreadcrumbEntry[];
}

interface PostByIdState {
  postData: IndividualPost | null;
  loading: boolean;
  error: string | null;
}

interface ISetPost {
  payload: {
    error: string | null;
    loading: boolean;
    data: IndividualPost | null;
  };
}

