import { PayloadAction } from '@reduxjs/toolkit';
import { PostSchema } from '../types/post';
import { buildSlice } from '../../../../store/lib/buildSlice/buildSlice';
import { PerformerPostByIdResponce } from '../../api/newPostFormApi';

const initialState: PostSchema = {
  name: '',
  currency: 'RUB',
  prepayment: 0,
  priceForDeliveryFix: 0,
  address: '',
  city: '',
  subcategory: [],
  country: '',
  deliveryType: 'NO_DELIVERY',
  paymentType: 'FIX',
  postType: 'SERVICES',
  price: 0,
  region: '',
  priceForDeliveryKm: 0,
  title: '',
  imagesSet: [],
  pdfSet: [],
  videoSet: [],
  videos: [{ id: 0, path: '' }],
  image: '',
  template: null,
  calendarType: 'GENERAL',
};

interface Payload<T extends keyof PostSchema> {
  key: T;
  value: PostSchema[T];
}

const newPost = buildSlice({
  name: 'newPostForm',
  initialState,
  reducers: {
    setField: <T extends keyof PostSchema>(
      state: PostSchema,
      { payload }: PayloadAction<Payload<T>>,
    ) => {
      state[payload.key] = payload.value;
    },
    setForm: (
      state: PostSchema,
      { payload }: PayloadAction<PerformerPostByIdResponce>,
    ) => {
      let key: keyof PerformerPostByIdResponce;
      for (key in payload) {
        if (key === 'videoSet') {
          state.videos =
            payload[key]?.length > 0 ? payload[key] : [{ id: 0, path: '' }];
        }
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        state[key] = payload[key];
      }
    },
    clearForm: (state: PostSchema) => {
      let key: keyof PostSchema;

      for (key in state) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        state[key] = initialState[key];
      }
    },
  },
});

export const [useNewPostActions, newPostSlice] = newPost;
