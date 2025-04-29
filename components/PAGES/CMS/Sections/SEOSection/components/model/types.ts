export interface SEOPost {
  id: number;
  name: string;
  date: string;
  country: string;
  region: string;
  link: string;
  title: string;
  description: string;
  turbo: string;
  uploadMode: string;
  uploadStatus: string;
  postId: number;
}

export interface ServerSEOResponse {
  seoPosts: SEOPost[];
  size: number;
}

export interface ServerSEOFilteredResponse {
  requests: SEOPost[];
  size: number;
}

export interface getAllSEOParamsI {
  page: number;
  size: number;
}

export interface seoPostCreateDTO {
  description: string;
  id: number;
}

export interface SEOFilterParams {
  country?: string;
  dateEnd?: string;
  dateStart?: string;
  name?: string;
  page: number;
  region?: string;
  size: number;
}

export interface seoPostUpdateDTO {
  link: string;
  description: string;
  turbo: string;
  uploadMode: string;
  uploadStatus: string;
}
