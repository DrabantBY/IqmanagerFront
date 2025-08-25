export namespace CategoriesType {
  type Menu = {
    id: number;
    idParent: number;
    itsEnd: boolean;
    image: string;
    categoryNames: string;
    blurImage: string | null;
    hidden: boolean;
    history: string | null;
    serialNumber: number;
    title: string | null;
  };

  type PopularPost = {
    id: number;
    name: string;
    title: string;
    image: string;
    blurImage: null | string;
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
}
