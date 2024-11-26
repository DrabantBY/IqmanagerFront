import { nanoid, PayloadAction } from '@reduxjs/toolkit';
import { ExtraNewPostSchema, PerformerConditionsType } from '../types/post';
import { buildSlice } from '../../../../store/lib/buildSlice/buildSlice';
import { ExtraTypesEnum } from '../../../../store/Posts/postByIdSlice';
import { PerformerPostByIdResponce } from '../../api/newPostFormApi';

const initialState: ExtraNewPostSchema = {
  // extra: [],
  ratesAndServices: {},
  type: ExtraTypesEnum.SELECT_SINGLE,
  title: 'Тариф',
  minTime: 0,
  maxTime: 0,
  minPerson: 0,
  maxPerson: 0,
  additionalPrice: 0,
  askForTheAddress: true,
  askTheDuration: true,
  askTheNumberOfPeople: true,
  radius: 0,
};

interface Payload<T extends keyof ExtraNewPostSchema> {
  key: T;
  value: ExtraNewPostSchema[T];
}

const extraPost = buildSlice({
  name: 'extraPostForm',
  initialState,
  reducers: {
    setField: <T extends keyof ExtraNewPostSchema>(
      state: ExtraNewPostSchema,
      { payload }: PayloadAction<Payload<T>>,
    ) => {
      state[payload.key] = payload.value;
    },
    setExtraForm: (
      state: ExtraNewPostSchema,
      { payload }: PayloadAction<PerformerPostByIdResponce>,
    ) => {
      let key: keyof PerformerPostByIdResponce;
      for (key in payload) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        switch (key) {
          case 'extra':
            if (payload[key] && payload[key]?.[0]) {
              state.title = payload[key]?.[0]?.title;
              state.type = payload[key]?.[0]?.type;
              state.ratesAndServices = Object.fromEntries(
                payload[key]?.[0]?.ratesAndServices?.map((item) => [
                  nanoid(),
                  item,
                ]),
              );
            }
            break;
          case 'conditions': {
            const conditions = payload[key] as PerformerConditionsType;
            for (const key in conditions) {
              state[key] = conditions[key];
            }
            break;
          }
        }
      }
    },
    clearForm: (state: ExtraNewPostSchema) => {
      let key: keyof ExtraNewPostSchema;

      for (key in state) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        state[key] = initialState[key];
      }
    },
  },
});

export const [useExtraPostActions, extraPostSlice] = extraPost;
