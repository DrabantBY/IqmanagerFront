export namespace CategoriesType {
  type Data = {
    id: number;
    idParent: number;
    serialNumber: number;
    itsEnd: boolean;
    hidden: boolean;
    image: string;
    categoryNames: string;
    metaTitle: string | null;
    metaDescription: string | null;
    blurImage: string | null;
    history: string | null;
    title: string | null;
  };

  type Category = {
    currentCategory: Data;
    subCategories: Data[];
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
