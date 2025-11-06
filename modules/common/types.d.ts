import {
  DELIVERY_TYPE_ENUM,
  EXTRA_TYPE_ENUM,
  PAYMENT_TYPE_ENUM,
  POST_TYPE_ENUM,
  STATUS_TYPE_ENUM,
  ROLE_TYPE_ENUM,
} from '@common/enums';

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

  type User = {
    name: null | string;
    role: null | ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
    agent?: boolean;
    favorites?: number[];
    blockStatus?: boolean;
    region?: null | string;
    country?: null | string;
    city?: null | string;
    logged?: boolean;
  };

  type TokenJwtPayload = {
    sub: string;
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
    exp: number;
    iat: number;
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
  type Card = {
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
    paymentType: PAYMENT_TYPE_ENUM;
    status: STATUS_TYPE_ENUM;
  };

  type List = {
    posts: Card[];
    totalCount: number;
  };

  type Description = Card & {
    performerId: number;
    prepayment: number;
    priceForDeliveryFix: number;
    priceForDeliveryKm: number;
    country: string;
    region: string;
    city: string;
    postType: POST_TYPE_ENUM;
    deliveryType: DELIVERY_TYPE_ENUM;
    imagesSet: ImageSet[];
    videoSet: VideoSet[];
    pdfSet: DocSet[];
    extra: Extra[];
    comments: Comment[];
    conditions: Conditions;
    history: BreadcrumbsType.Item[] | null;
    dateCreation: null | string;
    dateEdit: null | string;
  };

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

  type SideInfo = {
    id: number;
    value: string;
    label: string;
  };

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

  type Comment = {
    id: number;
    name: string;
    text: string;
    stars: number;
    date: number;
  };
}
