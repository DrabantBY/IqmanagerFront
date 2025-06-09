import {
  ExtraType,
  ExtraTypesEnum,
} from '../../../../../../../../store/Posts/postByIdSlice';

export interface getAllModerationPostsParamsI {
  page: number;
  size: number;
}

export interface getAllModerationPostsServerResponseI {
  post: PostI[];
  size: number;
}

export interface PostImage {
  id: number;
  path: string;
}

export interface PostVideo {
  id: number;
  path: string;
}

// export interface PostI {
//   id: number;
//   name: string;
//   performer: string;
//   phone: string;
//   region: string;
//   country: string;
//   category: string;
//   hasContract: boolean;
//   status: string;
//   blocked: boolean;
//   like: boolean;
//   title: string;
//   dateCreation?: string;
//   dateEdit?: string;
//   imagesSet: PostImage[];
//   videoSet: PostVideo[];
// }

export enum StatusEnum {
  ON_MODERATION = 'На модерации',
  PUBLISHED = 'Опубликовано',
  DELETED = 'Удален',
  HIDDEN = 'Скрыт',
  DENIED = 'Отклонено',
}

export interface getPortToUpdateParam {
  id: string;
}

export interface EditPostBody {
  id: number;
  name: string;
  title: string;
  like: boolean;
}

export interface PostI {
  id: number;
  name: string;
  performer: string;
  phone: string;
  region: string;
  country: string;
  category: string;
  hasContract: boolean;
  status: string;
  blocked: boolean;
  like: boolean;
  lowPrice: boolean;
  star: boolean;
  title: string;
  dateCreation?: string;
  dateEdit?: string;
  image: string | null;
  imagesSet: PostImage[];
  videoSet: PostVideo[];
  address: string;
  city: string;
  comments: Comment[];
  conditions: PostConditions;
  additionalPrice: number;
  askForTheAddress: boolean;
  askTheDuration: boolean;
  askTheNumberOfPeople: boolean;
  maxPerson: number;
  maxTime: number;
  minPerson: number;
  minTime: number;
  radius: number;
  currency: string;
  deliveryType: string;
  extra: ExtraType[];
  paymentType: string;
  pdfSet: pdfType[];
  postType: string;
  prepayment: number;
  price: number;
  priceForDeliveryFix: number;
  priceForDeliveryKm: number;
  stars: number;
  views: number;
  template: number;
  subcategory: number[];
  calendarType: 'GENERAL' | 'POST_SINGLE';
}

export interface ExtraUpdate {
  id: number;
  title: string;
  type: string;
}

export interface RateUpdate {
  id: number;
  name: string;
  price: number;
}

export interface pdfType {
  id: string;
  path: string;
}

export interface Comment {
  id: number;
  text: string;
  createdAt: string;
  authorId: number;
}

export interface PostConditions {
  id: number;
  minTime: number;
  maxTime: number;
  radius: number;
  minPerson: number;
  maxPerson: number;
  additionalPrice: number;
  askForTheAddress: boolean;
  askTheNumberOfPeople: boolean;
  askTheDuration: boolean;
}

export interface ratesAndServiceI {
  id: number;
  name: string;
  price: number;
}

export const mapExtraType: Record<ExtraTypesEnum, string> = {
  SELECT_SINGLE: 'Возможно выбрать один из вариантов',
  SELECT_MULTIPLE: 'Возможно выбрать несколько вариантов',
};

export const extraTypeOptions = [
  {
    label: mapExtraType[ExtraTypesEnum.SELECT_SINGLE],
    value: ExtraTypesEnum.SELECT_SINGLE,
  },
  {
    label: mapExtraType[ExtraTypesEnum.SELECT_MULTIPLE],
    value: ExtraTypesEnum.SELECT_MULTIPLE,
  },
];

export interface PostSideInfoDto {
  id?: number;
  label: string;
  value: string;
}

export interface PostSideInfo {
  id: number;
  label: string;
  value: string;
}
