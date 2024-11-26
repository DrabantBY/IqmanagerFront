export interface Category {
  id: number;
  idParent: number;
  itsEnd: boolean;
  image: string;
  blurImage: string | null;
  hidden: boolean;
  categoryNames: string;
  history: string | null;
  template?: string | null;
}

export interface Template {
  id: number;
  name: string;
}

export interface TemplatesResponse {
  value: number;
  label: string;
}

export interface NewCategoryI {
  blurImage?: string;
  categoryNames: string;
  hidden: boolean;
  idParent?: number;
  image?: string;
  itsEnd: boolean;
}
