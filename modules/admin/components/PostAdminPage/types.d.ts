import type { PostStatusEnum } from './const';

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
    preview: string | null;
  };
}
