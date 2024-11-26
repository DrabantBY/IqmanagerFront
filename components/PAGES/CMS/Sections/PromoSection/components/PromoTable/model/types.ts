import { Dayjs } from 'dayjs';

export interface PromoImageI {
  id: number;
  path: string;
}

export type PromoStatusI = "ACTIVE" | "INACTIVE";

export interface PromoI {
  date: string | Dayjs;
  id: number;
  imagesSet: PromoImageI[];
  name: string;
  rules: string;
  status: PromoStatusI;
}

export interface promoDTOI {
  date: string;
  imagesSet?: PromoImageI[];
  name: string;
  rules?: string;
  status: PromoStatusI;
  image?: string;
}

export interface ImagePromo {
  id: number;
  path: string;
}