import type { EXTRA_TYPE_ENUM } from '@common/enums';

export namespace BreadcrumbsType {
  type Item = [string, string];

  type Data = {
    title: string;
    path: string;
    links: { label: string; href: string }[];
  };
}

export namespace CommonType {
  type PartnerLink = {
    href: string;
    alt: string;
    src: string;
  };

  type Post = {
    id: number;
    name: string;
    title: string;
    image: string;
    blurImage: string;
    address: string;
    views: number;
    comments: number;
    like: boolean;
    stars: number;
    star: boolean;
    lowPrice: boolean;
    price: number;
    currency: string;
    paymentType: string;
    status: string;
  };

  type Posts = {
    posts: Post[];
    totalCount: number;
  };

  type InputMode =
    | 'search'
    | 'text'
    | 'url'
    | 'none'
    | 'email'
    | 'tel'
    | 'numeric'
    | 'decimal';

  type Alert = {
    message: string;
    type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';
    delay: number;
  };

  type Country = {
    id: number;
    country: string;
  };

  type Region = {
    id: number;
    region: string;
    country_id: number;
  };

  type City = {
    id: number;
    city: string;
    region: number;
  };
}

export namespace BitrixType {
  type Body = Partial<{
    ADDRESS: string;
    NAME: string;
    PHONE: string;
    EMAIL: string;
    COMMENTS: string;
  }>;

  type Data = {
    result: number;
    time: {
      start: number;
      finish: number;
      duration: number;
      processing: number;
      date_start: string;
      date_finish: string;
      operating_reset_at: number;
      operating: number;
    };
  };
}

export namespace PostType {
  type VideoPreview = {
    id: number;
    previewKey: string;
  };

  type VideoSet = {
    id: number;
    path: string;
    preview: VideoPreview | null;
  };

  type DocSet = {
    id: number;
    path: string;
    name: string | null;
  };

  type ImageSet = { id: number; path: string };

  type Rate = {
    id: number;
    name: string;
    price: number;
    image: string | null;
  };

  type Extra = {
    id: number;
    type: EXTRA_TYPE_ENUM;
    title: string;
    ratesAndServices: Rate[];
  };
}
