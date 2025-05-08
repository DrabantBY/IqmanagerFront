import { createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';
import { LocalesEnum } from '../../components/Modal/LanguageAndLocation/LanguageSelection';
import { PaymentType } from '../../components/NewPostForm/model/types/post';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { DEFAULT_ADDRESS } from '../../consts/ymaps';
import { CurrencyEnum } from '../../utils/currency/getCurrencyIcon';
import { getGeocodeURL } from '../../utils/getGeocodeURL';
import { BreadcrumbEntry } from '../Categories/categoriesByIdSlice';
import { AppThunk } from '../store';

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
  breadcrumbData: BreadcrumbEntry[];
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

interface ISetOriginCoords {
  payload: {
    lat: number;
    lng: number;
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
    setQuantityPosts: (
      state,
      action: { payload: { categoryId: number; postsNumber: number | null } },
    ) => {
      return {
        ...state,
        [action.payload.categoryId]: {
          ...state[action.payload.categoryId],
          postsNumber: action.payload.postsNumber,
        },
      };
    },
    setOriginCoordinates: (state, action: ISetOriginCoords) => {
      return { ...state, coords: { ...action.payload } };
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

// export const setPosts =
//   (
//     id: number,
//     prevState: PostsByCategoryIdType,
//     sortedPostsList: Post[],
//   ): AppThunk =>
//   async (dispatch) => {
//     dispatch(
//       postsSlice.actions.setPosts({
//         [id]: {
//           error: null,
//           loading: false,
//           postsList:
//             sortedPostsList.length === prevState.postsNumber
//               ? sortedPostsList
//               : prevState.postsList,
//           postsNumber: prevState ? prevState.postsNumber : null,
//           currentCategoryName: prevState ? prevState.currentCategoryName : null,
//           breadcrumbData: prevState ? prevState.breadcrumbData : [],
//           currentId: id,
//         },
//       }),
//     );
//   };

export const clearPosts =
  (id: number, prevState?: PostsByCategoryIdType): AppThunk =>
  async (dispatch) => {
    dispatch(
      postsSlice.actions.setPosts({
        [id]: {
          error: null,
          loading: false,
          postsList: [],
          postsNumber: prevState ? prevState.postsNumber : null,
          currentCategoryName: prevState ? prevState.currentCategoryName : null,
          currentCategoryTitle: prevState ? prevState.currentCategoryTitle : null,
          breadcrumbData: [],
          currentId: id,
        },
      }),
    );
  };
export const fetchPosts =
  (
    id: number,
    country: string,
    region: string,
    city: string,
    sorting: string,
    minPrice = 0,
    maxPrice = 0,
    rating = 0,
    quantity = 10,
    page = 0,
    language: LocalesEnum = LocalesEnum.ru,
    date: string | null = null,
  ): AppThunk =>
  async (dispatch) => {
    try {
      dispatch(
        postsSlice.actions.setPosts({
          [id]: {
            error: null,
            loading: true,
            postsList: [],
            postsNumber: null,
            currentCategoryName: null,
            currentCategoryTitle: null,
            breadcrumbData: [],
            currentId: id,
          },
        }),
      );

      let URL = `/api/posts?id=${id}`;
      if (country) {
        URL += `&c=${encodeURIComponent(country)}`;
      }
      if (region) {
        URL += `&r=${encodeURIComponent(region)}`;
      }
      if (city) {
        URL += `&city=${encodeURIComponent(city)}`;
      }
      URL += `&p=${page}`;
      URL += `&q=${quantity}`;
      URL += `&min=${minPrice}`;

      if (maxPrice) {
        URL += `&max=${maxPrice}`;
      }

      if (rating) {
        URL += `&s=${rating}`;
      }

      if (language) {
        URL += `&lg=${language}`;
      } else {
        URL += `&lg=ru`;
      }
      if (date) {
        URL += `&date=${encodeURIComponent(date)}`;
      }
      URL += `&order=${encodeURIComponent(sorting ? sorting : 'price,asc')}`;

      const dataRes = await fetch(`${CLIENT_SERVER_BASE}${URL}`, {
        method: 'GET',
        credentials: 'include',
      });
      const nameFromHeader = Buffer.from(
        dataRes.headers.get('category') ?? '',
        'base64',
      ).toString('utf-8');
      const categoryTitleFromHeader = Buffer.from(
        dataRes.headers.get('title') ?? '',
        'base64',
      ).toString('utf-8');
      const data = await dataRes.json();

      const breadcrumbRes = await fetch(
        `${CLIENT_SERVER_BASE}/api/history/${id}?lg=${language}`,
        {
          method: 'GET',
          credentials: 'include',
        },
      );
      const breadcrumbData = await breadcrumbRes.json();

      dispatch(
        postsSlice.actions.setPosts({
          [id]: {
            error: null,
            loading: false,
            postsList: data?.posts ?? [],
            postsNumber: data?.totalCount ?? 0,
            currentCategoryName: nameFromHeader,
            currentCategoryTitle: categoryTitleFromHeader,
            breadcrumbData: breadcrumbData,
            currentId: id,
          },
        }),
      );
    } catch (error) {
      dispatch(
        postsSlice.actions.setPosts({
          [id]: {
            error: JSON.stringify(error),
            loading: false,
            postsList: [],
            postsNumber: null,
            currentCategoryName: null,
            currentCategoryTitle: null,
            breadcrumbData: [],
            currentId: id,
          },
        }),
      );
    }
  };

// export const fetchQuantityPosts =
//   (
//     id: number,
//     country: string,
//     region: string,
//     city: string,
//     minPrice = 0,
//     maxPrice = 0,
//     rating = 0,
//     date = null,
//   ): AppThunk =>
//   async (dispatch) => {
//     try {
//       dispatch(
//         postsSlice.actions.setQuantityPosts({categoryId: id, postsNumber: null}),
//       );
//       let quantityURL = `/api/getQuantityPosts?id=${id}`;
//       if (country) {
//         quantityURL += `&c=${country}`;
//       } else {
//         quantityURL += `&c=Россия`;
//       }
//       if (region) {
//         quantityURL += `&r=${region}`;
//       } else {
//         quantityURL += `&r=Москва и Московская обл.`;
//       }
//       if (city) {
//         quantityURL += `&city=${city}`;
//       } else {
//         quantityURL += `&city=Москва`;
//       }
//       if (minPrice) {
//         quantityURL += `&min=${minPrice}`;
//       }
//       if (maxPrice) {
//         quantityURL += `&max=${maxPrice}`;
//       }
//       if (rating) {
//         quantityURL += `&s=${rating}`;
//       }
//       if (date) {
//         quantityURL += `&date=${date}`;
//       }
//       const numberRes = await fetch(`${CLIENT_SERVER_BASE}${quantityURL}`);
//       const number = await numberRes.json();
//       dispatch(postsSlice.actions.setQuantityPosts({ categoryId: id, postsNumber: number }));
//       return number;
//     } catch (error) {
//       dispatch(
//         postsSlice.actions.setQuantityPosts({categoryId: id, postsNumber: null}),
//       );
//     }
//   };

export const fetchGeoCoords = (): AppThunk => async (dispatch) => {
  try {
    const res = await fetch(getGeocodeURL(DEFAULT_ADDRESS));
    const data = await res.json();
    if (res.ok) {
      const coords = data.response.GeoObjectCollection.featureMember.map(
        (res) => {
          return {
            lat: res.GeoObject.Point.pos.split(' ')[1],
            lng: res.GeoObject.Point.pos.split(' ')[0],
          };
        },
      )[0];
      dispatch(postsSlice.actions.setOriginCoordinates(coords));
      return coords;
    } else {
      throw new Error('Fail fetch coords');
    }
  } catch (error) {
    console.log(error);
  }
};
