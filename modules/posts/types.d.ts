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
    country: string;
    region: string;
    city: string;
    page?: string;
    quantity?: string;
    search?: string;
    min?: string;
    max?: string;
    order?: string;
    startDate?: string;
    endDate?: string;
  };
}
