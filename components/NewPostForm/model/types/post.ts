import {
  ConditionsType,
  ExtraType,
  ImageType,
  PDFType,
  RatesAndServicesType,
  VideoType,
} from '../../../../store/Posts/postByIdSlice';

export interface Category {
  id: number;
  name: string;
}

export interface Subcategory {
  id: number;
  name: string;
}
export type PostType = 'SERVICES' | 'RENT' | 'TRANSPORT' | 'PRODUCT';
export type PaymentType = 'FIX' | 'PEOPLE' | 'HOURS' | 'HOURS_AND_FIX';
export type Currency = 'RUB' | 'USD' | 'EUR';
export type DeliveryType =
  | 'NO_DELIVERY'
  | 'FREE_UNLIMITED'
  | 'FREE_LIMITED_KILOMETER'
  | 'FREE_LIMITED_FIXED'
  | 'PER_KILOMETER'
  | 'FIXED'
  | 'FIXED_AND_PER_KILOMETER'
  | 'FIXED_PLUS_FIXED';

export enum CalendarType {
  GENERAL = 'Общий календарь Исполнителя',
  POST_SINGLE = 'Специальный календарь для объявления',
}

export interface PostSchema {
  name: string;
  image?: string;
  zipImageKey?: string;
  blurImage?: string;
  template: number | null;
  subcategory: number[];
  price: number;
  currency: Currency;
  priceForDeliveryFix: number;
  priceForDeliveryKm: number;
  title: string;
  address: string;
  postType: PostType;
  paymentType: PaymentType;
  /**
   *  @property in Percent
   */
  prepayment: number;
  deliveryType: DeliveryType;
  country: string;
  region: string;
  city: string;
  imagesSet?: ImageType[];
  videoSet?: VideoType[];
  pdfSet?: PDFType[];
  videos: VideoType[] | string[];
  calendarType: 'GENERAL' | 'POST_SINGLE';
}

export interface PostSchemaResponse extends PostSchema {
  id: number;
  like: boolean;
  stars: number;
  status: boolean;
}

export interface ExtraNewPostSchema
  extends PerformerExtraType,
    PerformerConditionsType {
  ratesAndServices?: Record<
    string,
    {
      name: string;
      price: number;
      id?: number;
      image?: string;
    }
  >;
}

export interface Errors {
  name?: string;
  image?: string;
  template?: string;
  subcategory?: string;
  price?: string;
  priceForDeliveryFix?: string;
  priceForDeliveryKm?: string;
  title?: string;
  address?: string;
  postType?: string;
  paymentType?: string;
  deliveryType?: string;
  country?: string;
  region?: string;
  city?: string;
}

export type PerformerRatesAndServicesType = Omit<
  RatesAndServicesType,
  'id' | 'image'
>;
export type PerformerExtraType = Omit<ExtraType, 'id' | 'ratesAndServices'>;
export type PerformerConditionsType = Omit<ConditionsType, 'id'>;

interface UploadVideoResponse {
  success: boolean;
  videoId: string;
}

interface DeleteVideoResponse {
  success: boolean;
}

interface UploadImagesResponse {
  success: boolean;
  imageUrls: string[];
}

interface UploadPdfResponse {
  success: boolean;
  pdfUrls: string[];
}

interface UploadMainImageResponse {
  success: boolean;
  imageUrl: string;
}

interface ErrorResponse {
  error: unknown;
  [key: string]: unknown;
}

type VoidResponse = void | { data: void };

export type UploadRequest =
  | Promise<UploadVideoResponse | ErrorResponse | VoidResponse>
  | Promise<DeleteVideoResponse | ErrorResponse | VoidResponse>
  | Promise<UploadImagesResponse | ErrorResponse | VoidResponse>
  | Promise<UploadPdfResponse | ErrorResponse | VoidResponse>
  | Promise<UploadMainImageResponse | ErrorResponse | VoidResponse>;
