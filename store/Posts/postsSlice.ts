import { createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { PaymentType } from '../../components/NewPostForm/model/types/post';
import { CurrencyEnum } from '../../utils/currency/getCurrencyIcon';
export interface Post {
  id: number;
  name: string;
  title: string;
  image?: string;
  address: string | null;
  views?: number | null;
  stars: number;
  like: boolean;
  star: boolean;
  lowPrice: boolean;
  currency: CurrencyEnum;
  price: number;
  dateCreation?: string;
  dateEdit?: string;
  status?: PostStatus;
  paymentType: PaymentType;
}

export type PostStatus =
  | 'ON_MODERATION'
  | 'PUBLISHED'
  | 'DELETED'
  | 'HIDDEN'
  | 'DENIED';

interface Coords {
  lat: number;
  lng: number;
}

type PostsByCategoryIdType = {
  postsList?: Post[];
  currentCategoryName: string | null;
  currentCategoryTitle: string | null;
  postsNumber?: number | null;
  loading: boolean;
  error: string | null;
  breadcrumbData: [string, number][];
  currentId: number;
};

interface PostsState {
  [id: number]: PostsByCategoryIdType;
  coords: Coords;
}

interface ISetPosts {
  payload: {
    [id: number]: PostsByCategoryIdType;
  };
}

const initialState: PostsState = {
  coords: {
    lat: 0,
    lng: 0,
  },
};

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action: ISetPosts) => {
      return { ...state, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => {
      const payload = (action as { payload?: { posts?: PostsState } }).payload;

      if (!payload?.posts) return;

      return {
        ...state,
        ...payload.posts,
      };
    });
  },
});
