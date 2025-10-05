export namespace PostsType {
  type Item = {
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

  type List = {
    posts: Item[];
    totalCount: number;
  };

  type QueryParams = {
    id: string;
    idParent?: string;
    c: string;
    r: string;
    city: string;
    p?: string;
    q?: string;
    s?: string;
    min?: string;
    max?: string;
    order?: string;
    search?: string;
    startDate?: string;
    endDate?: string;
  };
}
