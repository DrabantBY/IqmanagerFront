export interface Request {
  id: number;
  name: string;
  phone: string;
  comment: string;
  image: string;
  dateOrder: string;
  file?: File;
  control: number;
  commentFromAdmin: string | null;
}

export interface ServerRequestsResponse {
  requests: Request[];
  size: number;
}

export interface FilterRequestsParams {
  dateOrder?: string;
  name?: string;
  phone?: string;
  page: number;
  size: number;
}
