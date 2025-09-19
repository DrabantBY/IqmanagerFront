import { CalendarTypeEnum, DeliveryTypeEnum } from '@admin/const';

import {
  PostStatusEnum,
  PostExtraEnum,
  PostTypeEnum,
  PostPaymentEnum,
} from './const';

export namespace AdminPostType {
  type Data = {
    id: number;
    name: string;
    performer: string;
    phone: string;
    region: string;
    country: string;
    category: string;
    hasContract: boolean;
    lowPrice: boolean;
    star: boolean;
    likeIq: boolean;
    status: PostStatusEnum;
    blocked: boolean;
    dateCreation: string;
    dateEdit: string;
    mainImage: string;
    imagesSet: ImageData[];
    videoSet: VideoData[];
    pdfSet: DocumentData[];
    conditions: Conditions;
    extra: Extra[];
  };

  type Filters = {
    id: string;
    category: string;
    performer: string;
    phone: string;
    country: string;
    region: string;
    blocked: string;
    contract: string;
    status: string;
    page: string;
    size: string;
  };

  type FetchResponse = { post: Data[]; size: number };

  type ImageData = { id: number; path: string };

  type DocumentData = {
    id: number;
    path: string;
    name: string | null;
  };

  type VideoData = {
    id: number;
    path: string;
  };

  type Conditions = {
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
  };

  type Rate = {
    id: number;
    name: string;
    price: number;
    image: string | null;
  };

  type Extra = {
    id: number;
    type: PostExtraEnum;
    title: string;
    ratesAndServices: Rate[];
  };

  type BodyRequest = {
    id: number;
    name: string;
    title: string;
    country: string;
    region: string;
    city: string;
    address: string;
    postType: PostTypeEnum;
    calendarType: CalendarTypeEnum;
    paymentType: PostPaymentEnum;
    deliveryType: DeliveryTypeEnum;
    currency: string;
    prepayment: number;
    price: number;
    priceForDeliveryFix: number;
    priceForDeliveryKm: number;
    template: number;
    subcategory: number[];
  };

  type Description = Data &
    BodyRequest & {
      performerId: number;
      blurImage: string | null;
      views: number;
      stars: number;
      comments: null;
      history: null;
    };

  type PartProps = {
    category: string;
    name: string;
    country: string;
    region: string;
    city: string;
    address: string;
    dateEdit: string;
  };
}
