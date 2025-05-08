export interface Category {
  id: number;
  idParent: number;
  itsEnd: boolean;
  image: string;
  serialNumber: number;
  blurImage: string | null;
  hidden: boolean;
  categoryNames: string;
  history: string | null;
  template?: string | null;
  title: string | null;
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
  blurImage?: string | null;
  categoryNames: string;
  hidden: boolean;
  idParent?: number;
  image?: string | null;
  itsEnd: boolean;
  template?: null;
  id: number;
  serialNumber: number;
  title?: string | null;
}
